#!/usr/bin/env python3
"""
SOTA Benchmark Data Collection Agent
- Runs on Windows with Python 3.x.
- Collects benchmark score candidates from configured sources.
- Validates source attribution and numeric scores.
- Applies verified scores to site/data/dashboard-data.json.
- Generates scores.json, changelog.json, snapshots.json, local status, and HTML report.

Design principle: no unsupported score fabrication. A score is applied only when it is numeric,
source-attributed, benchmark-registered, and above the configured confidence threshold.
"""

from __future__ import annotations

import argparse
import csv
import datetime as _dt
import hashlib
import html
import json
import math
import os
import re
import shutil
import sys
import traceback
import urllib.error
import urllib.request
from dataclasses import dataclass, asdict
from html.parser import HTMLParser
from pathlib import Path
from typing import Any, Dict, Iterable, List, Optional, Tuple

KST = _dt.timezone(_dt.timedelta(hours=9), name="KST")


def now_kst() -> _dt.datetime:
    return _dt.datetime.now(tz=KST)


def ts_compact() -> str:
    return now_kst().strftime("%Y%m%d_%H%M%S_KST")


def ts_human() -> str:
    return now_kst().strftime("%Y-%m-%d %H:%M:%S KST")


def ensure_parent(path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)


def read_json(path: Path, default: Any = None) -> Any:
    if not path.exists():
        return default
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def write_json(path: Path, data: Any) -> None:
    ensure_parent(path)
    tmp = path.with_suffix(path.suffix + ".tmp")
    with tmp.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
    tmp.replace(path)


def write_text(path: Path, text: str) -> None:
    ensure_parent(path)
    path.write_text(text, encoding="utf-8")


def sha256_text(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8", errors="replace")).hexdigest()


def slugify(text: str) -> str:
    text = text.strip().lower()
    text = re.sub(r"[^a-z0-9가-힣]+", "-", text)
    text = re.sub(r"-+", "-", text).strip("-")
    return text or "unknown"


def as_float(value: Any) -> Optional[float]:
    if value is None:
        return None
    if isinstance(value, (int, float)) and math.isfinite(float(value)):
        return float(value)
    s = str(value).strip()
    if not s:
        return None
    s = s.replace(",", "")
    m = re.search(r"[-+]?\d+(?:\.\d+)?", s)
    if not m:
        return None
    try:
        return float(m.group(0))
    except ValueError:
        return None


def boolish(value: Any, default: bool = False) -> bool:
    if isinstance(value, bool):
        return value
    if value is None:
        return default
    s = str(value).strip().lower()
    if s in {"1", "true", "yes", "y", "on"}:
        return True
    if s in {"0", "false", "no", "n", "off"}:
        return False
    return default


def download_text(url: str, timeout: int = 30) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "SOTA-Local-Data-Agent/1.0 (+local research dashboard)",
            "Accept": "application/json,text/html,text/plain,*/*",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        charset = resp.headers.get_content_charset() or "utf-8"
        raw = resp.read()
    return raw.decode(charset, errors="replace")


def get_by_path(obj: Any, path: str) -> Any:
    cur = obj
    if path in {"", ".", None}:
        return cur
    for part in str(path).split("."):
        if not part:
            continue
        if isinstance(cur, list):
            try:
                cur = cur[int(part)]
            except (ValueError, IndexError):
                return None
        elif isinstance(cur, dict):
            cur = cur.get(part)
        else:
            return None
    return cur


@dataclass
class CandidateScore:
    source_id: str
    extraction_method: str
    model_name: str
    benchmark_id: str
    score: float
    benchmark_name: str = ""
    vendor: str = "Unknown"
    lower_better: Optional[bool] = None
    source_url: str = ""
    source_title: str = ""
    evidence_text: str = ""
    evidence_hash: str = ""
    captured_at_kst: str = ""
    release_date: str = ""
    model_class: str = "Frontier"
    country: str = "Unknown"
    cost_output: Optional[float] = None
    confidence: float = 0.0
    auto_apply: bool = True
    status: str = "candidate"
    reason: str = ""

    def normalize(self) -> "CandidateScore":
        self.model_name = str(self.model_name).strip()
        self.benchmark_id = slugify(str(self.benchmark_id).strip())
        self.benchmark_name = str(self.benchmark_name or self.benchmark_id).strip()
        self.vendor = str(self.vendor or "Unknown").strip()
        self.source_url = str(self.source_url or "").strip()
        self.source_title = str(self.source_title or "").strip()
        self.evidence_text = str(self.evidence_text or "").strip()
        if not self.evidence_hash:
            self.evidence_hash = sha256_text(self.evidence_text or f"{self.model_name}|{self.benchmark_id}|{self.score}|{self.source_url}")
        if not self.captured_at_kst:
            self.captured_at_kst = ts_human()
        return self


class TableParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tables: List[List[List[str]]] = []
        self._in_table = False
        self._in_cell = False
        self._current_table: List[List[str]] = []
        self._current_row: List[str] = []
        self._cell_parts: List[str] = []

    def handle_starttag(self, tag: str, attrs: List[Tuple[str, Optional[str]]]):
        tag = tag.lower()
        if tag == "table":
            self._in_table = True
            self._current_table = []
        elif self._in_table and tag == "tr":
            self._current_row = []
        elif self._in_table and tag in {"td", "th"}:
            self._in_cell = True
            self._cell_parts = []

    def handle_endtag(self, tag: str):
        tag = tag.lower()
        if self._in_table and tag in {"td", "th"}:
            text = " ".join("".join(self._cell_parts).split())
            self._current_row.append(text)
            self._in_cell = False
        elif self._in_table and tag == "tr":
            if any(c.strip() for c in self._current_row):
                self._current_table.append(self._current_row)
            self._current_row = []
        elif tag == "table" and self._in_table:
            if self._current_table:
                self.tables.append(self._current_table)
            self._in_table = False

    def handle_data(self, data: str):
        if self._in_cell:
            self._cell_parts.append(data)


class SotaAgent:
    def __init__(self, root: Path, config_path: Path):
        self.root = root.resolve()
        self.config_path = config_path.resolve()
        self.config = read_json(self.config_path, default={})
        self.paths = {k: self.root / v for k, v in self.config.get("paths", {}).items()}
        self.log_path = self.paths.get("run_log", self.root / "agent/logs/ai_agent_run.log")
        self.messages: List[str] = []

    def log(self, msg: str) -> None:
        line = f"[{ts_human()}] {msg}"
        self.messages.append(line)
        ensure_parent(self.log_path)
        with self.log_path.open("a", encoding="utf-8") as f:
            f.write(line + "\n")
        print(line)

    def load_dashboard(self) -> Dict[str, Any]:
        path = self.paths.get("dashboard_data", self.root / "site/data/dashboard-data.json")
        data = read_json(path, default=None)
        if not isinstance(data, dict):
            raise RuntimeError(f"Dashboard data not found or invalid: {path}")
        data.setdefault("benchmarks", [])
        data.setdefault("models", [])
        data.setdefault("meta", {})
        return data

    def dashboard_benchmarks(self, dashboard: Dict[str, Any]) -> Dict[str, Dict[str, Any]]:
        return {slugify(b.get("id", b.get("name", ""))): b for b in dashboard.get("benchmarks", []) if isinstance(b, dict)}

    def collect(self) -> List[CandidateScore]:
        candidates: List[CandidateScore] = []
        for source in self.config.get("sources", []):
            if not source.get("enabled", False):
                continue
            sid = source.get("id", "unknown_source")
            stype = source.get("type", "")
            try:
                self.log(f"Collecting from source={sid}, type={stype}")
                if stype == "dashboard_json_probe":
                    candidates.extend(self.collect_dashboard_json_probe(source))
                elif stype == "local_csv":
                    candidates.extend(self.collect_local_csv(source))
                elif stype == "json_endpoint":
                    candidates.extend(self.collect_json_endpoint(source))
                elif stype == "html_table":
                    candidates.extend(self.collect_html_table(source))
                else:
                    self.log(f"Skipped unsupported source type: {stype}")
            except Exception as exc:
                self.log(f"Source failed: {sid}: {exc}")
                self.log(traceback.format_exc())
        # Deduplicate: keep highest confidence for same model-benchmark-source-score.
        unique: Dict[Tuple[str, str, str, float], CandidateScore] = {}
        for c in candidates:
            c.normalize()
            key = (slugify(c.model_name), c.benchmark_id, c.source_url, c.score)
            old = unique.get(key)
            if old is None or c.confidence > old.confidence:
                unique[key] = c
        return list(unique.values())

    def collect_dashboard_json_probe(self, source: Dict[str, Any]) -> List[CandidateScore]:
        out: List[CandidateScore] = []
        trust = float(source.get("trust", 0.90))
        cache_dir = self.paths.get("cache_dir", self.root / "agent/cache")
        cache_dir.mkdir(parents=True, exist_ok=True)
        for url in source.get("urls", []):
            try:
                text = download_text(url, timeout=35)
                (cache_dir / f"{slugify(source.get('id','source'))}_{sha256_text(url)[:10]}.txt").write_text(text, encoding="utf-8")
                data = json.loads(text)
            except Exception as exc:
                self.log(f"Probe URL failed: {url}: {exc}")
                continue

            if isinstance(data, dict) and isinstance(data.get("models"), list):
                benchmarks = data.get("benchmarks", []) if isinstance(data.get("benchmarks"), list) else []
                bmap = {slugify(b.get("id", b.get("name", ""))): b for b in benchmarks if isinstance(b, dict)}
                for m in data.get("models", []):
                    if not isinstance(m, dict) or not isinstance(m.get("scores"), dict):
                        continue
                    for bid, value in m.get("scores", {}).items():
                        score = as_float(value)
                        if score is None:
                            continue
                        binfo = bmap.get(slugify(bid), {})
                        evidence = f"Dashboard JSON row: model={m.get('name','')}; benchmark={bid}; score={score}; url={url}"
                        out.append(CandidateScore(
                            source_id=source.get("id", "dashboard_json_probe"),
                            extraction_method="dashboard_json_probe",
                            model_name=m.get("name", m.get("id", "Unknown Model")),
                            benchmark_id=bid,
                            benchmark_name=binfo.get("name", bid),
                            score=score,
                            vendor=m.get("vendor", "Unknown"),
                            lower_better=binfo.get("lower_better"),
                            source_url=url,
                            source_title="Public SOTA dashboard JSON",
                            evidence_text=evidence,
                            release_date=m.get("release_date", ""),
                            model_class=m.get("class", "Frontier"),
                            country=m.get("country", "Unknown"),
                            cost_output=as_float(m.get("cost_output")),
                            confidence=trust,
                            auto_apply=True,
                        ))
                self.log(f"Accepted JSON dashboard schema from {url}: {len(out)} candidate scores so far")
                break

            if isinstance(data, dict) and isinstance(data.get("scores"), list):
                for row in data.get("scores", []):
                    if not isinstance(row, dict):
                        continue
                    c = self.candidate_from_row(row, source, source_url=url, method="scores_json_rows")
                    if c:
                        out.append(c)
                self.log(f"Accepted scores-row JSON schema from {url}: {len(out)} candidate scores so far")
                break

            self.log(f"Probe URL had JSON but no recognized schema: {url}")
        return out

    def collect_local_csv(self, source: Dict[str, Any]) -> List[CandidateScore]:
        path = self.root / source.get("path", "agent/manual_ingest/verified_scores.csv")
        out: List[CandidateScore] = []
        if not path.exists():
            self.log(f"Manual CSV not found: {path}")
            return out
        with path.open("r", encoding="utf-8-sig", newline="") as f:
            lines = [line for line in f if not line.lstrip().startswith("#") and line.strip()]
        if not lines:
            return out
        reader = csv.DictReader(lines)
        for row in reader:
            c = self.candidate_from_row(row, source, source_url=row.get("source_url", "manual://verified_csv"), method="local_verified_csv")
            if c:
                out.append(c)
        return out

    def collect_json_endpoint(self, source: Dict[str, Any]) -> List[CandidateScore]:
        url = source.get("url", "")
        text = download_text(url, timeout=35)
        data = json.loads(text)
        rows = get_by_path(data, source.get("rows_path", ""))
        if not isinstance(rows, list):
            raise RuntimeError(f"rows_path did not resolve to a list: {source.get('rows_path')}")
        fmap = source.get("field_map", {})
        out: List[CandidateScore] = []
        for row in rows:
            if not isinstance(row, dict):
                continue
            mapped = {k: get_by_path(row, v) for k, v in fmap.items()}
            c = self.candidate_from_row(mapped, source, source_url=mapped.get("source_url") or url, method="json_endpoint")
            if c:
                out.append(c)
        return out

    def collect_html_table(self, source: Dict[str, Any]) -> List[CandidateScore]:
        url = source.get("url", "")
        text = download_text(url, timeout=35)
        parser = TableParser()
        parser.feed(text)
        aliases = source.get("column_aliases", {})
        model_aliases = {a.lower() for a in aliases.get("model_name", ["model", "model name", "system"])}
        score_aliases = {a.lower() for a in aliases.get("score", ["score", "accuracy"])}
        out: List[CandidateScore] = []
        for table in parser.tables:
            if not table or len(table) < 2:
                continue
            headers = [h.strip().lower() for h in table[0]]
            model_idx = next((i for i, h in enumerate(headers) if h in model_aliases), None)
            score_idx = next((i for i, h in enumerate(headers) if h in score_aliases), None)
            if model_idx is None or score_idx is None:
                continue
            for r in table[1:]:
                if max(model_idx, score_idx) >= len(r):
                    continue
                score = as_float(r[score_idx])
                if score is None:
                    continue
                evidence = " | ".join(r)
                out.append(CandidateScore(
                    source_id=source.get("id", "html_table"),
                    extraction_method="html_table",
                    model_name=r[model_idx],
                    benchmark_id=source.get("benchmark_id", "unknown_benchmark"),
                    benchmark_name=source.get("benchmark_name", source.get("benchmark_id", "Unknown Benchmark")),
                    score=score,
                    source_url=url,
                    source_title=source.get("description", "HTML leaderboard table"),
                    evidence_text=evidence,
                    confidence=float(source.get("trust", 0.80)),
                    auto_apply=True,
                ))
        return out

    def candidate_from_row(self, row: Dict[str, Any], source: Dict[str, Any], source_url: str, method: str) -> Optional[CandidateScore]:
        score = as_float(row.get("score") or row.get("raw_score") or row.get("value"))
        if score is None:
            return None
        model_name = row.get("model_name") or row.get("model") or row.get("model_id")
        benchmark_id = row.get("benchmark_id") or row.get("benchmark") or row.get("benchmark_name")
        if not model_name or not benchmark_id:
            return None
        evidence = row.get("evidence_text") or row.get("evidence") or f"row={json.dumps(row, ensure_ascii=False)}"
        return CandidateScore(
            source_id=source.get("id", "unknown_source"),
            extraction_method=method,
            model_name=str(model_name),
            benchmark_id=str(benchmark_id),
            benchmark_name=str(row.get("benchmark_name") or row.get("benchmark") or benchmark_id),
            score=score,
            vendor=str(row.get("vendor") or "Unknown"),
            lower_better=boolish(row.get("lower_better"), default=False) if row.get("lower_better") is not None else None,
            source_url=str(row.get("source_url") or source_url),
            source_title=str(row.get("source_title") or row.get("title") or source.get("description", "Source row")),
            evidence_text=str(evidence),
            release_date=str(row.get("release_date") or ""),
            model_class=str(row.get("model_class") or row.get("class") or "Frontier"),
            country=str(row.get("country") or "Unknown"),
            cost_output=as_float(row.get("cost_output")),
            confidence=float(source.get("trust", 0.85)),
            auto_apply=boolish(row.get("auto_apply"), default=True),
        )

    def validate(self, candidates: List[CandidateScore], dashboard: Dict[str, Any]) -> Tuple[List[CandidateScore], List[CandidateScore]]:
        policy = self.config.get("review_policy", {})
        min_conf = float(policy.get("auto_apply_min_confidence", 0.92))
        allow_new_bench = bool(policy.get("allow_new_benchmarks", False))
        require_url = bool(policy.get("require_source_url", True))
        require_hash = bool(policy.get("require_evidence_hash", True))
        defaults = self.config.get("benchmark_defaults", {})
        dmin = float(defaults.get("default_min", 0))
        dmax = float(defaults.get("default_max", 100))
        bmap = self.dashboard_benchmarks(dashboard)

        accepted: List[CandidateScore] = []
        rejected: List[CandidateScore] = []
        for c in candidates:
            c.normalize()
            reasons: List[str] = []
            if not c.model_name or slugify(c.model_name) == "unknown":
                reasons.append("missing model name")
            if not c.benchmark_id:
                reasons.append("missing benchmark id")
            if c.benchmark_id not in bmap and not allow_new_bench:
                reasons.append(f"benchmark not registered: {c.benchmark_id}")
            if not math.isfinite(c.score):
                reasons.append("score is not finite")
            if c.benchmark_id in bmap:
                binfo = bmap[c.benchmark_id]
                c.lower_better = bool(binfo.get("lower_better", False))
                # Most dashboard metrics are percentage-like. Keep this guard broad enough for custom values.
                if c.score < dmin - 1e-9 or c.score > max(dmax, 1000) + 1e-9:
                    reasons.append(f"score outside broad sanity range: {c.score}")
            if require_url and not (c.source_url.startswith("http://") or c.source_url.startswith("https://") or c.source_url.startswith("manual://")):
                reasons.append("missing or unsupported source URL")
            if require_hash and not c.evidence_hash:
                reasons.append("missing evidence hash")
            if c.confidence < min_conf:
                reasons.append(f"confidence below threshold: {c.confidence:.2f} < {min_conf:.2f}")
            if not c.auto_apply:
                reasons.append("auto_apply is false")
            if reasons:
                c.status = "rejected"
                c.reason = "; ".join(reasons)
                rejected.append(c)
            else:
                c.status = "verified"
                c.reason = "passed validation"
                accepted.append(c)
        return accepted, rejected

    def backup_dashboard(self) -> Optional[Path]:
        src = self.paths.get("dashboard_data", self.root / "site/data/dashboard-data.json")
        if not src.exists():
            return None
        backup_dir = self.paths.get("backup_dir", self.root / "agent/backups")
        backup_dir.mkdir(parents=True, exist_ok=True)
        dst = backup_dir / f"dashboard-data_{ts_compact()}.json"
        shutil.copy2(src, dst)
        return dst

    def apply(self, accepted: List[CandidateScore], dashboard: Dict[str, Any]) -> List[Dict[str, Any]]:
        policy = self.config.get("review_policy", {})
        if not bool(policy.get("auto_apply_verified", True)):
            self.log("auto_apply_verified is false; no dashboard changes applied")
            return []
        allow_new_models = bool(policy.get("allow_new_models", True))
        bmap = self.dashboard_benchmarks(dashboard)
        models = dashboard.setdefault("models", [])
        midx: Dict[str, Dict[str, Any]] = {}
        for m in models:
            if not isinstance(m, dict):
                continue
            midx[slugify(m.get("id") or m.get("name", ""))] = m
            midx[slugify(m.get("name", ""))] = m
        changes: List[Dict[str, Any]] = []

        for c in accepted:
            key = slugify(c.model_name)
            m = midx.get(key)
            if m is None:
                if not allow_new_models:
                    continue
                m = {
                    "id": key,
                    "name": c.model_name,
                    "vendor": c.vendor or "Unknown",
                    "country": c.country or "Unknown",
                    "type": "Unknown",
                    "class": c.model_class or "Frontier",
                    "release_date": c.release_date or "",
                    "cost_output": c.cost_output if c.cost_output is not None else None,
                    "scores": {},
                    "score_sources": {}
                }
                models.append(m)
                midx[key] = m
                midx[slugify(c.model_name)] = m
                changes.append({"change_type": "new_model", "model": c.model_name, "captured_at_kst": c.captured_at_kst})
            m.setdefault("scores", {})
            m.setdefault("score_sources", {})
            old = m["scores"].get(c.benchmark_id)
            new = int(c.score) if float(c.score).is_integer() else c.score
            # Apply if new, changed, or source missing. Keep an audit trail either way.
            if old != new or c.benchmark_id not in m.get("score_sources", {}):
                m["scores"][c.benchmark_id] = new
                m["score_sources"][c.benchmark_id] = {
                    "source_id": c.source_id,
                    "source_url": c.source_url,
                    "source_title": c.source_title,
                    "evidence_text": c.evidence_text[:1000],
                    "evidence_hash": c.evidence_hash,
                    "captured_at_kst": c.captured_at_kst,
                    "confidence": c.confidence,
                    "extraction_method": c.extraction_method
                }
                changes.append({
                    "change_type": "score_update" if old is not None else "new_score",
                    "model": m.get("name"),
                    "benchmark_id": c.benchmark_id,
                    "benchmark_name": bmap.get(c.benchmark_id, {}).get("name", c.benchmark_name),
                    "old_score": old,
                    "new_score": new,
                    "source_url": c.source_url,
                    "captured_at_kst": c.captured_at_kst,
                    "evidence_hash": c.evidence_hash,
                })
        dashboard.setdefault("meta", {})
        dashboard["meta"]["last_updated"] = f"AI Agent update basis 06:00 KST; last run {ts_human()}"
        dashboard["meta"]["agent_note"] = "Scores are applied only after numeric validation and source attribution. See ai_agent_update_latest.html."
        return changes

    def export_scores(self, dashboard: Dict[str, Any]) -> Dict[str, Any]:
        rows: List[Dict[str, Any]] = []
        bmap = self.dashboard_benchmarks(dashboard)
        for m in dashboard.get("models", []):
            scores = m.get("scores", {}) if isinstance(m, dict) else {}
            sources = m.get("score_sources", {}) if isinstance(m, dict) else {}
            for bid, score in scores.items():
                sb = sources.get(bid, {}) if isinstance(sources, dict) else {}
                rows.append({
                    "model_id": m.get("id"),
                    "model_name": m.get("name"),
                    "vendor": m.get("vendor"),
                    "benchmark_id": bid,
                    "benchmark_name": bmap.get(slugify(bid), {}).get("name", bid),
                    "score": score,
                    "lower_better": bmap.get(slugify(bid), {}).get("lower_better", False),
                    "source_url": sb.get("source_url", ""),
                    "source_title": sb.get("source_title", ""),
                    "evidence_hash": sb.get("evidence_hash", ""),
                    "captured_at_kst": sb.get("captured_at_kst", "")
                })
        return {"generated_at_kst": ts_human(), "scores": rows}

    def append_changelog(self, changes: List[Dict[str, Any]]) -> Dict[str, Any]:
        path = self.paths.get("changelog", self.root / "site/data/changelog.json")
        changelog = read_json(path, default={"entries": []})
        if not isinstance(changelog, dict):
            changelog = {"entries": []}
        entries = changelog.setdefault("entries", [])
        if changes:
            entries.insert(0, {
                "run_at_kst": ts_human(),
                "update_basis_time_kst": self.config.get("update_basis_time_kst", "06:00"),
                "change_count": len(changes),
                "changes": changes,
            })
        changelog["last_generated_at_kst"] = ts_human()
        write_json(path, changelog)
        return changelog

    def write_snapshot(self, dashboard: Dict[str, Any]) -> None:
        path = self.paths.get("snapshots", self.root / "site/data/snapshots.json")
        snapshots = read_json(path, default={"snapshots": []})
        if not isinstance(snapshots, dict):
            snapshots = {"snapshots": []}
        ranked = []
        for m in dashboard.get("models", []):
            scores = [as_float(v) for v in (m.get("scores") or {}).values()]
            nums = [v for v in scores if v is not None]
            ranked.append({"model_id": m.get("id"), "model_name": m.get("name"), "mean_raw_score": round(sum(nums)/len(nums), 4) if nums else None})
        ranked.sort(key=lambda x: (x["mean_raw_score"] is not None, x["mean_raw_score"] or -1), reverse=True)
        snapshots.setdefault("snapshots", []).insert(0, {
            "captured_at_kst": ts_human(),
            "update_basis_time_kst": self.config.get("update_basis_time_kst", "06:00"),
            "model_count": len(dashboard.get("models", [])),
            "benchmark_count": len(dashboard.get("benchmarks", [])),
            "top_models_by_mean_raw_score": ranked[:10]
        })
        snapshots["snapshots"] = snapshots["snapshots"][:90]
        write_json(path, snapshots)

    def write_status(self, accepted: List[CandidateScore], rejected: List[CandidateScore], changes: List[Dict[str, Any]]) -> None:
        status_path = self.paths.get("local_status", self.root / "site/data/local-update-status.json")
        status = {
            "status": "ok",
            "last_run_at_kst": ts_human(),
            "update_basis_time_kst": self.config.get("update_basis_time_kst", "06:00"),
            "agent": self.config.get("agent_name", "SOTA Benchmark Data Collection Agent"),
            "accepted_candidates": len(accepted),
            "rejected_candidates": len(rejected),
            "applied_changes": len(changes),
            "latest_report": "ai_agent_update_latest.html"
        }
        write_json(status_path, status)
        # Keep old root-level status file for previous package compatibility.
        write_json(self.root / "site/local-update-status.json", status)

    def html_report(self, candidates: List[CandidateScore], accepted: List[CandidateScore], rejected: List[CandidateScore], changes: List[Dict[str, Any]], backup_path: Optional[Path]) -> str:
        def esc(x: Any) -> str:
            return html.escape("" if x is None else str(x))
        def row(c: CandidateScore) -> str:
            return (
                f"<tr><td>{esc(c.status)}</td><td>{esc(c.model_name)}</td><td>{esc(c.benchmark_id)}</td>"
                f"<td>{esc(c.score)}</td><td>{esc(c.confidence)}</td><td><a href='{esc(c.source_url)}'>{esc(c.source_title or c.source_url)}</a></td>"
                f"<td><code>{esc(c.evidence_hash[:12])}</code></td><td>{esc(c.reason)}</td></tr>"
            )
        change_rows = "".join(
            f"<tr><td>{esc(x.get('change_type'))}</td><td>{esc(x.get('model'))}</td><td>{esc(x.get('benchmark_id',''))}</td><td>{esc(x.get('old_score',''))}</td><td>{esc(x.get('new_score',''))}</td><td><a href='{esc(x.get('source_url',''))}'>source</a></td></tr>"
            for x in changes
        ) or "<tr><td colspan='6'>No dashboard changes were applied in this run.</td></tr>"
        return f"""<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>SOTA AI Agent Update Report</title>
<style>
body{{font-family:Segoe UI,Arial,sans-serif;margin:32px;background:#f8fafc;color:#0f172a}} .card{{background:white;border:1px solid #e2e8f0;border-radius:16px;padding:20px;margin:16px 0;box-shadow:0 8px 30px rgba(15,23,42,.06)}}
table{{border-collapse:collapse;width:100%;font-size:14px}} th,td{{border-bottom:1px solid #e2e8f0;padding:10px;text-align:left;vertical-align:top}} th{{background:#f1f5f9}} code{{background:#f1f5f9;padding:2px 6px;border-radius:6px}} .ok{{color:#15803d}} .warn{{color:#b45309}}
</style></head><body>
<h1>SOTA Benchmark Data Collection Agent Report</h1>
<p><strong>Run time:</strong> {esc(ts_human())}<br><strong>Update basis time:</strong> {esc(self.config.get('update_basis_time_kst','06:00'))} KST<br><strong>Backup:</strong> {esc(str(backup_path) if backup_path else 'No backup created')}</p>
<div class="card"><h2>Summary</h2>
<ul><li>Total candidates: <strong>{len(candidates)}</strong></li><li>Accepted candidates: <strong class="ok">{len(accepted)}</strong></li><li>Rejected candidates: <strong class="warn">{len(rejected)}</strong></li><li>Applied dashboard changes: <strong>{len(changes)}</strong></li></ul>
</div>
<div class="card"><h2>Applied Changes</h2><table><thead><tr><th>Type</th><th>Model</th><th>Benchmark</th><th>Old</th><th>New</th><th>Source</th></tr></thead><tbody>{change_rows}</tbody></table></div>
<div class="card"><h2>Accepted Candidates</h2><table><thead><tr><th>Status</th><th>Model</th><th>Benchmark</th><th>Score</th><th>Confidence</th><th>Source</th><th>Evidence Hash</th><th>Reason</th></tr></thead><tbody>{''.join(row(c) for c in accepted) or '<tr><td colspan="8">No accepted candidates.</td></tr>'}</tbody></table></div>
<div class="card"><h2>Rejected Candidates</h2><table><thead><tr><th>Status</th><th>Model</th><th>Benchmark</th><th>Score</th><th>Confidence</th><th>Source</th><th>Evidence Hash</th><th>Reason</th></tr></thead><tbody>{''.join(row(c) for c in rejected) or '<tr><td colspan="8">No rejected candidates.</td></tr>'}</tbody></table></div>
<div class="card"><h2>Policy</h2><pre>{esc(json.dumps(self.config.get('review_policy', {}), ensure_ascii=False, indent=2))}</pre></div>
</body></html>"""

    def run(self, apply_changes: bool = True) -> int:
        self.log("==== SOTA AI Agent run started ====")
        dashboard = self.load_dashboard()
        backup_path = self.backup_dashboard() if apply_changes else None
        if backup_path:
            self.log(f"Dashboard backup created: {backup_path}")
        candidates = self.collect()
        accepted, rejected = self.validate(candidates, dashboard)
        changes: List[Dict[str, Any]] = []
        if apply_changes:
            changes = self.apply(accepted, dashboard)
            write_json(self.paths.get("dashboard_data", self.root / "site/data/dashboard-data.json"), dashboard)
            write_json(self.paths.get("scores_export", self.root / "site/data/scores.json"), self.export_scores(dashboard))
            self.append_changelog(changes)
            self.write_snapshot(dashboard)
        write_json(self.paths.get("candidate_scores", self.root / "agent/state/candidate_scores.json"), [asdict(c) for c in candidates])
        write_json(self.paths.get("accepted_scores", self.root / "agent/state/accepted_scores.json"), [asdict(c) for c in accepted])
        write_json(self.paths.get("rejected_scores", self.root / "agent/state/rejected_scores.json"), [asdict(c) for c in rejected])
        if apply_changes:
            self.write_status(accepted, rejected, changes)
        report = self.html_report(candidates, accepted, rejected, changes, backup_path)
        write_text(self.paths.get("report_latest_agent", self.root / "agent/reports/ai_agent_update_latest.html"), report)
        write_text(self.paths.get("report_latest_site", self.root / "site/ai_agent_update_latest.html"), report)
        self.log(f"Candidates={len(candidates)}, accepted={len(accepted)}, rejected={len(rejected)}, changes={len(changes)}")
        self.log("==== SOTA AI Agent run finished ====")
        return 0


def main(argv: Optional[List[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="SOTA Benchmark Data Collection Agent")
    parser.add_argument("command", nargs="?", default="run", choices=["run", "collect", "validate"], help="Command to run")
    parser.add_argument("--root", default=str(Path(__file__).resolve().parents[1]), help="Package root path")
    parser.add_argument("--config", default="agent/agent_config.json", help="Config path relative to root or absolute")
    parser.add_argument("--apply", action="store_true", help="Apply verified scores to dashboard-data.json")
    parser.add_argument("--no-apply", action="store_true", help="Collect and validate only")
    args = parser.parse_args(argv)
    root = Path(args.root).resolve()
    config_path = Path(args.config)
    if not config_path.is_absolute():
        config_path = root / config_path
    agent = SotaAgent(root, config_path)
    apply_changes = args.apply or (args.command == "run" and not args.no_apply)
    if args.command in {"collect", "validate"}:
        apply_changes = False
    return agent.run(apply_changes=apply_changes)


if __name__ == "__main__":
    raise SystemExit(main())
