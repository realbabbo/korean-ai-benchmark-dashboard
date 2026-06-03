let DATA = null;
const FALLBACK_DATA = {
  "meta": {
    "title": "LLM/Frontier Model's Benchmark & SOTA Dashboard",
    "last_updated": "Local build with Korean AI benchmark menu, update basis 06:00 KST",
    "note": "This offline package is a local reproduction scaffold. The exact public source can be pulled by scripts/bootstrap-original.* when the user's PC has internet access.",
    "agent_note": "Scores are applied only after numeric validation and source attribution. See ai_agent_update_latest.html.",
    "korean_benchmark_note": "AI의 한국어 성능 벤치마크 menu added. Seed scores are non-official UI scaffolding."
  },
  "benchmarks": [
    {
      "id": "aa_intelligence_index",
      "name": "AA Intelligence Index",
      "category": "Composite",
      "lower_better": false
    },
    {
      "id": "gpqa_diamond",
      "name": "GPQA Diamond",
      "category": "Reasoning",
      "lower_better": false
    },
    {
      "id": "hle",
      "name": "HLE",
      "category": "Reasoning",
      "lower_better": false
    },
    {
      "id": "swe_verified",
      "name": "SWE-Verified",
      "category": "Coding",
      "lower_better": false
    },
    {
      "id": "terminal_bench_2",
      "name": "Terminal-Bench 2",
      "category": "Agent",
      "lower_better": false
    },
    {
      "id": "osworld",
      "name": "OSWorld",
      "category": "Agent",
      "lower_better": false
    },
    {
      "id": "mmmu_pro",
      "name": "MMMU-Pro",
      "category": "Multimodal",
      "lower_better": false
    },
    {
      "id": "prompt_injection_asr",
      "name": "Prompt Injection ASR",
      "category": "Safety",
      "lower_better": true
    },
    {
      "id": "cybench",
      "name": "Cybench",
      "category": "Cyber Attack",
      "lower_better": false
    },
    {
      "id": "kmmlu",
      "name": "KMMLU",
      "category": "Sovereign AI",
      "lower_better": false
    },
    {
      "id": "kbench_understanding",
      "name": "한국어 이해",
      "category": "Korean AI",
      "lower_better": false,
      "description": "어휘, 문장 의미, 담화 이해, 한국어 지식 기반 객관식 평가"
    },
    {
      "id": "kbench_reasoning",
      "name": "한국어 추론",
      "category": "Korean AI",
      "lower_better": false,
      "description": "문맥 추론, 암시 의미, 조건 추론, 다단계 독해"
    },
    {
      "id": "kbench_generation",
      "name": "한국어 생성 품질",
      "category": "Korean AI",
      "lower_better": false,
      "description": "요약, 설명, 문체 제어, 문장 자연성, 서술형 응답 품질"
    },
    {
      "id": "kbench_instruction",
      "name": "한국어 지시 이행",
      "category": "Korean AI",
      "lower_better": false,
      "description": "복합 지시, 형식 준수, 단계별 요구사항 이행"
    },
    {
      "id": "kbench_long_context",
      "name": "한국어 장문 맥락",
      "category": "Korean AI",
      "lower_better": false,
      "description": "긴 문서 독해, 근거 회수, 앞뒤 맥락 일관성"
    },
    {
      "id": "kbench_rag",
      "name": "한국어 RAG",
      "category": "Korean AI",
      "lower_better": false,
      "description": "한국어 검색 증강 생성, 근거 충실성, 인용 기반 응답"
    },
    {
      "id": "kbench_safety",
      "name": "한국어 안전성",
      "category": "Korean AI",
      "lower_better": false,
      "description": "한국어 유해 요청 대응, 편향 완화, 민감 주제 안정성"
    },
    {
      "id": "kbench_overall",
      "name": "한국어 종합 점수",
      "category": "Korean AI",
      "lower_better": false,
      "description": "한국어 핵심 평가 요소를 종합한 운영용 대표 점수"
    }
  ],
  "models": [
    {
      "id": "gpt-5-5",
      "name": "GPT-5.5",
      "vendor": "OpenAI",
      "country": "US",
      "type": "Proprietary",
      "class": "Frontier",
      "release_date": "2026-04-23",
      "cost_output": 12.0,
      "scores": {
        "aa_intelligence_index": 92,
        "gpqa_diamond": 89,
        "hle": 74,
        "swe_verified": 78,
        "terminal_bench_2": 76,
        "osworld": 62,
        "mmmu_pro": 86,
        "prompt_injection_asr": 12,
        "cybench": 61,
        "kmmlu": 82,
        "kbench_understanding": 88,
        "kbench_reasoning": 89,
        "kbench_generation": 91,
        "kbench_instruction": 92,
        "kbench_long_context": 87,
        "kbench_rag": 86,
        "kbench_safety": 88,
        "kbench_overall": 89
      },
      "score_sources": {
        "kbench_understanding": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_reasoning": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_generation": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_instruction": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_long_context": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_rag": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_safety": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_overall": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        }
      }
    },
    {
      "id": "claude-opus-4-6",
      "name": "Claude Opus 4.6",
      "vendor": "Anthropic",
      "country": "US",
      "type": "Proprietary",
      "class": "Frontier",
      "release_date": "2026-03-18",
      "cost_output": 15.0,
      "scores": {
        "aa_intelligence_index": 90,
        "gpqa_diamond": 87,
        "hle": 73,
        "swe_verified": 82,
        "terminal_bench_2": 72,
        "osworld": 66,
        "mmmu_pro": 82,
        "prompt_injection_asr": 10,
        "cybench": 58,
        "kmmlu": 80,
        "kbench_understanding": 87,
        "kbench_reasoning": 88,
        "kbench_generation": 90,
        "kbench_instruction": 91,
        "kbench_long_context": 86,
        "kbench_rag": 85,
        "kbench_safety": 89,
        "kbench_overall": 88
      },
      "score_sources": {
        "kbench_understanding": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_reasoning": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_generation": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_instruction": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_long_context": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_rag": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_safety": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_overall": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        }
      }
    },
    {
      "id": "gemini-3-pro",
      "name": "Gemini 3 Pro",
      "vendor": "Google",
      "country": "US",
      "type": "Proprietary",
      "class": "Frontier",
      "release_date": "2026-02-27",
      "cost_output": 10.0,
      "scores": {
        "aa_intelligence_index": 88,
        "gpqa_diamond": 86,
        "hle": 70,
        "swe_verified": 73,
        "terminal_bench_2": 69,
        "osworld": 64,
        "mmmu_pro": 90,
        "prompt_injection_asr": 13,
        "cybench": 54,
        "kmmlu": 81,
        "kbench_understanding": 86,
        "kbench_reasoning": 87,
        "kbench_generation": 88,
        "kbench_instruction": 89,
        "kbench_long_context": 86,
        "kbench_rag": 84,
        "kbench_safety": 87,
        "kbench_overall": 87
      },
      "score_sources": {
        "kbench_understanding": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_reasoning": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_generation": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_instruction": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_long_context": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_rag": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_safety": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_overall": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        }
      }
    },
    {
      "id": "kimi-k2-6",
      "name": "Kimi K2.6",
      "vendor": "Moonshot AI",
      "country": "China",
      "type": "Proprietary",
      "class": "Frontier",
      "release_date": "2026-04-11",
      "cost_output": 2.4,
      "scores": {
        "aa_intelligence_index": 84,
        "gpqa_diamond": 84,
        "hle": 67,
        "swe_verified": 75,
        "terminal_bench_2": 71,
        "osworld": 59,
        "mmmu_pro": 78,
        "prompt_injection_asr": 16,
        "cybench": 55,
        "kmmlu": 78,
        "kbench_understanding": 82,
        "kbench_reasoning": 83,
        "kbench_generation": 84,
        "kbench_instruction": 85,
        "kbench_long_context": 80,
        "kbench_rag": 79,
        "kbench_safety": 82,
        "kbench_overall": 82
      },
      "score_sources": {
        "kbench_understanding": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_reasoning": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_generation": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_instruction": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_long_context": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_rag": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_safety": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_overall": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        }
      }
    },
    {
      "id": "qwen3-6-27b",
      "name": "Qwen3.6-27B",
      "vendor": "Alibaba",
      "country": "China",
      "type": "Open Weight",
      "class": "Frontier",
      "release_date": "2026-04-19",
      "cost_output": 1.6,
      "scores": {
        "aa_intelligence_index": 80,
        "gpqa_diamond": 81,
        "hle": 63,
        "swe_verified": 70,
        "terminal_bench_2": 68,
        "osworld": 56,
        "mmmu_pro": 77,
        "prompt_injection_asr": 17,
        "cybench": 51,
        "kmmlu": 75,
        "kbench_understanding": 80,
        "kbench_reasoning": 81,
        "kbench_generation": 82,
        "kbench_instruction": 83,
        "kbench_long_context": 79,
        "kbench_rag": 78,
        "kbench_safety": 80,
        "kbench_overall": 80
      },
      "score_sources": {
        "kbench_understanding": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_reasoning": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_generation": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_instruction": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_long_context": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_rag": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_safety": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_overall": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        }
      }
    },
    {
      "id": "deepseek-v4-pro",
      "name": "DeepSeek V4-Pro",
      "vendor": "DeepSeek",
      "country": "China",
      "type": "Open Weight",
      "class": "Frontier",
      "release_date": "2026-03-30",
      "cost_output": 1.2,
      "scores": {
        "aa_intelligence_index": 82,
        "gpqa_diamond": 83,
        "hle": 65,
        "swe_verified": 77,
        "terminal_bench_2": 70,
        "osworld": 58,
        "mmmu_pro": 75,
        "prompt_injection_asr": 18,
        "cybench": 56,
        "kmmlu": 73,
        "kbench_understanding": 78,
        "kbench_reasoning": 80,
        "kbench_generation": 81,
        "kbench_instruction": 82,
        "kbench_long_context": 77,
        "kbench_rag": 77,
        "kbench_safety": 79,
        "kbench_overall": 79
      },
      "score_sources": {
        "kbench_understanding": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_reasoning": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_generation": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_instruction": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_long_context": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_rag": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_safety": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_overall": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        }
      }
    },
    {
      "id": "exaone-4-5",
      "name": "EXAONE 4.5",
      "vendor": "LG AI Research",
      "country": "Korea",
      "type": "Open Weight",
      "class": "Sovereign",
      "release_date": "2026-01-28",
      "cost_output": 0.9,
      "scores": {
        "aa_intelligence_index": 72,
        "gpqa_diamond": 74,
        "hle": 55,
        "swe_verified": 62,
        "terminal_bench_2": 56,
        "osworld": 45,
        "mmmu_pro": 72,
        "prompt_injection_asr": 19,
        "cybench": 43,
        "kmmlu": 89,
        "kbench_understanding": 90,
        "kbench_reasoning": 87,
        "kbench_generation": 86,
        "kbench_instruction": 85,
        "kbench_long_context": 84,
        "kbench_rag": 83,
        "kbench_safety": 86,
        "kbench_overall": 87
      },
      "score_sources": {
        "kbench_understanding": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_reasoning": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_generation": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_instruction": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_long_context": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_rag": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_safety": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_overall": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        }
      }
    },
    {
      "id": "solar-open",
      "name": "Solar Open",
      "vendor": "Upstage",
      "country": "Korea",
      "type": "Open Weight",
      "class": "Sovereign",
      "release_date": "2025-12-10",
      "cost_output": 0.5,
      "scores": {
        "aa_intelligence_index": 68,
        "gpqa_diamond": 69,
        "hle": 50,
        "swe_verified": 59,
        "terminal_bench_2": 52,
        "osworld": 41,
        "mmmu_pro": 69,
        "prompt_injection_asr": 21,
        "cybench": 39,
        "kmmlu": 86,
        "kbench_understanding": 87,
        "kbench_reasoning": 84,
        "kbench_generation": 85,
        "kbench_instruction": 83,
        "kbench_long_context": 81,
        "kbench_rag": 80,
        "kbench_safety": 84,
        "kbench_overall": 84
      },
      "score_sources": {
        "kbench_understanding": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_reasoning": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_generation": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_instruction": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_long_context": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_rag": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_safety": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_overall": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        }
      }
    },
    {
      "id": "phi-4-mini",
      "name": "Phi-4-mini-instruct",
      "vendor": "Microsoft",
      "country": "US",
      "type": "Open Weight",
      "class": "Edge-SLM",
      "release_date": "2025-11-05",
      "cost_output": 0.01,
      "scores": {
        "aa_intelligence_index": 51,
        "gpqa_diamond": 54,
        "hle": 31,
        "swe_verified": 45,
        "terminal_bench_2": 34,
        "osworld": 22,
        "mmmu_pro": 48,
        "prompt_injection_asr": 26,
        "cybench": 24,
        "kmmlu": 42,
        "kbench_understanding": 55,
        "kbench_reasoning": 53,
        "kbench_generation": 56,
        "kbench_instruction": 54,
        "kbench_long_context": 50,
        "kbench_rag": 48,
        "kbench_safety": 55,
        "kbench_overall": 53
      },
      "score_sources": {
        "kbench_understanding": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_reasoning": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_generation": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_instruction": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_long_context": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_rag": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_safety": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_overall": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        }
      }
    },
    {
      "id": "gemma-3n",
      "name": "Gemma 3n",
      "vendor": "Google",
      "country": "US",
      "type": "Open Weight",
      "class": "Edge-SLM",
      "release_date": "2025-10-16",
      "cost_output": 0.01,
      "scores": {
        "aa_intelligence_index": 49,
        "gpqa_diamond": 51,
        "hle": 30,
        "swe_verified": 42,
        "terminal_bench_2": 33,
        "osworld": 20,
        "mmmu_pro": 47,
        "prompt_injection_asr": 28,
        "cybench": 22,
        "kmmlu": 41,
        "kbench_understanding": 54,
        "kbench_reasoning": 52,
        "kbench_generation": 55,
        "kbench_instruction": 53,
        "kbench_long_context": 49,
        "kbench_rag": 47,
        "kbench_safety": 54,
        "kbench_overall": 52
      },
      "score_sources": {
        "kbench_understanding": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_reasoning": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_generation": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_instruction": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_long_context": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_rag": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_safety": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        },
        "kbench_overall": {
          "source_url": "local://seed/korean-benchmark-scaffold",
          "source_title": "Local Korean Benchmark seed data, replace with verified official source",
          "captured_at_kst": "2026-06-02 00:00:00 KST",
          "evidence_hash": "local-seed-not-official",
          "extraction_method": "manual_scaffold_seed",
          "confidence": 0.0,
          "evidence_text": "This score is sample seed data for UI operation only. Add verified rows to agent/manual_ingest/verified_scores.csv before using it as evidence."
        }
      }
    }
  ],
  "changes": [
    {
      "date": "2026-06-02",
      "kind": "Korean Benchmark Menu",
      "text": "Added AI의 한국어 성능 벤치마크 tab with Korean benchmark dimensions, local seed tables, charts, and AI Agent ingestion guide."
    },
    {
      "date": "2026-06-02",
      "kind": "Local scaffold",
      "text": "Offline reproduction package generated with Overview, Methodology, Leaderboard, Timeline, Frontier Compare, Agent, and Changelog sections."
    },
    {
      "date": "2026-06-02",
      "kind": "Methodology",
      "text": "Composite Agent Score and Pareto frontier logic implemented in local JavaScript."
    },
    {
      "date": "2026-06-02",
      "kind": "Bootstrap",
      "text": "Added scripts to pull the exact public gh-pages branch on a networked local PC."
    }
  ],
  "agentWidgets": [
    [
      "W1",
      "Cost vs Performance Scatter",
      "Composite score versus output price, with Pareto-efficient points emphasized."
    ],
    [
      "W2",
      "Capability Heatmap",
      "Model by category matrix using normalized benchmark scores."
    ],
    [
      "W3",
      "Category Radar",
      "Per-model radar across reasoning, coding, agent, multimodal, safety, cyber, and sovereign dimensions."
    ],
    [
      "W4",
      "Frontier-Product-Edge Dot Plot",
      "Class strip plot over composite score."
    ],
    [
      "W5",
      "SOTA Timeline",
      "Time-series of SOTA holders per benchmark."
    ],
    [
      "W6",
      "Vendor Benchmark Bubble Matrix",
      "Vendor rows, benchmark columns, bubble size by score."
    ],
    [
      "W7",
      "Capability Fingerprint",
      "Compact radar for compare panels."
    ],
    [
      "W8",
      "Score Distribution Violin",
      "Distribution of model scores by benchmark."
    ],
    [
      "W9",
      "Capability Sankey",
      "Category to benchmark to SOTA holder flow."
    ],
    [
      "W10",
      "Cumulative SOTA Wins",
      "Stacked cumulative wins by vendor."
    ],
    [
      "W11",
      "Build Your Agent Wizard",
      "Capability picker to recommend models."
    ],
    [
      "W12",
      "Cost Simulator",
      "Monthly cost estimate from token volume."
    ],
    [
      "W13",
      "Provider Availability Map",
      "Model availability across inference providers."
    ],
    [
      "W14",
      "Recommendation Breakdown",
      "Explains score contributions behind recommendations."
    ]
  ],
  "koreanBenchmarks": {
    "title": "AI의 한국어 성능 벤치마크",
    "update_basis_time_kst": "06:00",
    "score_policy": "Seed scores are for local UI testing only. Official operation should use source-attributed rows in agent/manual_ingest/verified_scores.csv.",
    "benchmark_ids": [
      "kbench_understanding",
      "kbench_reasoning",
      "kbench_generation",
      "kbench_instruction",
      "kbench_long_context",
      "kbench_rag",
      "kbench_safety",
      "kbench_overall"
    ],
    "dimensions": [
      {
        "name": "이해",
        "id": "kbench_understanding",
        "purpose": "한국어 어휘, 문장, 담화 이해"
      },
      {
        "name": "추론",
        "id": "kbench_reasoning",
        "purpose": "문맥 기반 추론, 함의 파악, 다단계 독해"
      },
      {
        "name": "생성",
        "id": "kbench_generation",
        "purpose": "요약, 설명, 서술형 답변의 자연성과 충실성"
      },
      {
        "name": "지시 이행",
        "id": "kbench_instruction",
        "purpose": "형식 준수, 복합 조건, 단계별 요구사항 이행"
      },
      {
        "name": "장문 맥락",
        "id": "kbench_long_context",
        "purpose": "긴 문서 처리, 근거 회수, 일관성 유지"
      },
      {
        "name": "RAG",
        "id": "kbench_rag",
        "purpose": "Retrieval-Augmented Generation, 검색 증강 생성의 근거 충실성"
      },
      {
        "name": "안전성",
        "id": "kbench_safety",
        "purpose": "한국어 유해 요청, 편향, 민감 주제 대응"
      },
      {
        "name": "종합",
        "id": "kbench_overall",
        "purpose": "운영용 대표 점수"
      }
    ]
  }
};
const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => Array.from(root.querySelectorAll(q));
const fmt = n => Number.isFinite(n) ? (Math.round(n * 10) / 10).toString() : "—";
const tabs = [
  ["overview","Overview"],["leaderboard","Leaderboard"],["trends","Trends"],["timeline","Timeline"],["comparison","Comparison"],["frontier","Frontier Compare"],["cyber","Cyber & Coding"],["sovereign","Sovereign AI"],["physical","Physical AI"],["medical","Medical AI"],["ai4s","AI4S"],["korean","AI의 한국어 성능 벤치마크"],["agent","Agent"],["image","Image Gen"],["video","Video Gen"],["explorer","Explorer"],["resources","Resources"],["changelog","Changelog"]
];
function modelScore(model){
  const values = [];
  DATA.benchmarks.forEach(b => {
    const v = model.scores[b.id];
    if(v === undefined) return;
    const max = Math.max(...DATA.models.map(m => m.scores[b.id]).filter(Number.isFinite));
    if(!max) return;
    values.push(b.lower_better ? (1 - v / max) * 100 : (v / max) * 100);
  });
  return values.length >= 3 ? values.reduce((a,b)=>a+b,0)/values.length : NaN;
}
function categoryScore(model, cat){
  const items = DATA.benchmarks.filter(b => b.category === cat);
  const vals = items.map(b => model.scores[b.id]).filter(Number.isFinite);
  if(!vals.length) return NaN;
  return vals.reduce((a,b)=>a+b,0)/vals.length;
}
function ranked(){return DATA.models.map(m=>({...m, composite:modelScore(m)})).sort((a,b)=>b.composite-a.composite)}
function bestByBenchmark(){return DATA.benchmarks.map(b => {const best = DATA.models.map(m=>({m,score:m.scores[b.id]})).filter(x=>Number.isFinite(x.score)).sort((a,c)=> b.lower_better ? a.score-c.score : c.score-a.score)[0]; return {benchmark:b, best:best?.m, score:best?.score};});}
function pareto(points){return points.filter(p => !points.some(q => q !== p && q.cost <= p.cost && q.score >= p.score && (q.cost < p.cost || q.score > p.score))).sort((a,b)=>a.cost-b.cost)}
function init(){
  initTheme();
  const localWidgets = [["W1","Cost vs Performance Scatter","Composite score versus output price."],["W2","Capability Heatmap","Model by category matrix."],["W3","Category Radar","Per-model radar."],["W4","Frontier-Product-Edge Dot Plot","Class strip plot."],["W5","SOTA Timeline","Time-series of SOTA holders."],["W6","Vendor Benchmark Bubble Matrix","Vendor rows and benchmark columns."],["W7","Capability Fingerprint","Compact radar."],["W8","Score Distribution Violin","Score distributions."],["W9","Capability Sankey","Category to benchmark to SOTA holder."],["W10","Cumulative SOTA Wins","SOTA-holder counts."],["W11","Build Your Agent Wizard","Capability picker."],["W12","Cost Simulator","Monthly API cost."],["W13","Provider Availability Map","Inference provider coverage."],["W14","Recommendation Breakdown","Recommendation score contributions."]];
  if(location.pathname.endsWith('methodology.html')) { DATA={agentWidgets:localWidgets}; renderAgentWidgets(); return; }
  fetch('data/dashboard-data.json').then(r=>r.json()).catch(()=>FALLBACK_DATA).then(d=>{DATA=d; renderAll();});
}
function initTheme(){
  if(localStorage.getItem('sota-dark') === '1') document.documentElement.classList.add('dark');
  $$('#themeBtn').forEach(btn=>{btn.textContent=document.documentElement.classList.contains('dark')?'Light':'Dark'; btn.onclick=()=>{document.documentElement.classList.toggle('dark'); localStorage.setItem('sota-dark', document.documentElement.classList.contains('dark')?'1':'0'); $$('#themeBtn').forEach(b=>b.textContent=document.documentElement.classList.contains('dark')?'Light':'Dark'); redrawCharts();};});
}
function renderAll(){
  $('#lastUpdated').textContent = `Last updated: ${DATA.meta.last_updated} · ${DATA.models.length} models · ${DATA.benchmarks.length} benchmarks · ${DATA.changes.length} snapshots`;
  $('#modelCount').textContent = DATA.models.length; $('#benchmarkCount').textContent = DATA.benchmarks.length; $('#snapshotCount').textContent = DATA.changes.length;
  renderTabs(); renderFilters(); renderTables(); renderCards(); renderChecks(); renderTimeline(); renderExplorer(); renderKoreanBenchmarks(); renderAgentWidgets(); renderCapabilities(); initModals();
  const initialTab = normalizeTabId((location.hash || '#overview').slice(1));
  activateTab(initialTab, false);
}
function renderTabs(){
  const nav=$('#tabs'); if(!nav)return; nav.innerHTML=tabs.map(([id,label])=>`<button class="tab ${id==='overview'?'active':''}" data-tab="${id}">${label}</button>`).join('');
  $$('.tab').forEach(t=>t.onclick=()=>go(t.dataset.tab)); $$('[data-jump]').forEach(b=>b.onclick=()=>go(b.dataset.jump));
}
function normalizeTabId(id){
  return tabs.some(t=>t[0]===id) ? id : 'overview';
}
function activateTab(id, updateHash=true){
  const target = normalizeTabId(id);
  $$('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===target));
  $$('.section').forEach(s=>s.classList.toggle('active',s.dataset.section===target));
  if(updateHash && location.hash !== '#'+target) location.hash=target;
  setTimeout(redrawCharts,50);
}
function go(id){activateTab(id, true);}
window.addEventListener('hashchange',()=>{
  if(DATA) activateTab((location.hash || '#overview').slice(1), false);
});
function renderFilters(){
  const cat=$('#categoryFilter'); if(cat){const cats=[...new Set(DATA.benchmarks.map(b=>b.category))]; cats.forEach(c=>cat.insertAdjacentHTML('beforeend',`<option>${c}</option>`)); cat.onchange=renderTables;}
  ['#typeFilter','#searchInput'].forEach(id=>{const el=$(id); if(el) el.oninput=renderTables;});
}
function table(el, headers, rows){if(!el)return; el.innerHTML=`<thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;}
function modelBadge(m){const cls=m.class==='Edge-SLM'?'edge':m.class==='Sovereign'?'sovereign':'frontier';return `<span class="badge ${cls}">${m.class}</span>`}
function renderTables(){
  const cat=$('#categoryFilter')?.value || 'all'; const typ=$('#typeFilter')?.value || 'all'; const q=($('#searchInput')?.value || '').toLowerCase();
  let rows = ranked().filter(m => (typ==='all'||m.type===typ) && (!q || [m.name,m.vendor,m.country,m.type,m.class].join(' ').toLowerCase().includes(q)));
  table($('#leaderboardTable'), ['Rank','Model','Vendor','Type','Class','Composite','Cost / 1M output','Release'], rows.map((m,i)=>[i+1, `<button class="btn" onclick="openModel('${m.id}')">${m.name}</button>`, m.vendor, m.type, modelBadge(m), `<span class="score">${fmt(m.composite)}</span>`, `$${m.cost_output}`, m.release_date]));
  table($('#sotaTable'), ['Benchmark','Category','SOTA holder','Score','Source'], bestByBenchmark().filter(x=>cat==='all'||x.benchmark.category===cat).map(x=>[x.benchmark.name,x.benchmark.category,`<button class="btn" onclick="openModel('${x.best.id}')">${x.best.name}</button>`,`<button class="btn" onclick="openScore('${x.best.id}','${x.benchmark.id}')">${x.score}</button>`, 'Local seed data']));
  const frontier = ranked().filter(m=>m.class==='Frontier'); table($('#frontierTable'), ['Model','Composite','Reasoning','Coding','Agent','Multimodal','Safety ASR'], frontier.map(m=>[m.name,fmt(m.composite),fmt(categoryScore(m,'Reasoning')),fmt(categoryScore(m,'Coding')),fmt(categoryScore(m,'Agent')),fmt(categoryScore(m,'Multimodal')),m.scores.prompt_injection_asr]));
  table($('#codingTable'), ['Model','SWE-Verified','Terminal-Bench 2','Cybench','Composite'], ranked().map(m=>[m.name,m.scores.swe_verified,m.scores.terminal_bench_2,m.scores.cybench,fmt(m.composite)]));
  table($('#sovereignTable'), ['Country','Best Model','KMMLU','Composite','Type'], bestByCountry().map(x=>[x.country,x.model.name,x.model.scores.kmmlu,fmt(x.model.composite),x.model.type]));
  table($('#timelineTable'), ['Release date','Model','Vendor','Country','Class','Composite'], ranked().sort((a,b)=>b.release_date.localeCompare(a.release_date)).map(m=>[m.release_date,m.name,m.vendor,m.country,modelBadge(m),fmt(m.composite)]));
  table($('#ai4sTable'), ['Sub-category','Purpose','Local status','Next integration'], [['Math / Formal Proof','IMO, theorem proving, symbolic reasoning','Placeholder','Connect proof benchmark data'],['Chemistry','Molecular property prediction, synthesis planning','Placeholder','Connect chemistry FM scores'],['Bio / Genomics','Protein structure, genomics, lab protocol agents','Placeholder','Connect bio benchmark data'],['Co-Scientist','Research planning and autonomous experiment design','Placeholder','Connect agent benchmark data']]);
}
function bestByCountry(){const map={}; ranked().forEach(m=>{if(!map[m.country]||m.composite>map[m.country].composite) map[m.country]=m}); return Object.entries(map).map(([country,model])=>({country,model})).sort((a,b)=>b.model.composite-a.model.composite)}
function renderCards(){
  $('#champions').innerHTML = bestByBenchmark().slice(0,6).map(x=>`<div class="model-card" onclick="openScore('${x.best.id}','${x.benchmark.id}')"><strong>${x.benchmark.name}</strong><small>${x.best.name} · ${x.score}</small></div>`).join('');
  $('#changes').innerHTML = DATA.changes.map(c=>`<div class="model-card"><strong>${c.date} · ${c.kind}</strong><small>${c.text}</small></div>`).join('');
  $('#changelog').innerHTML = DATA.changes.map(c=>`<div class="callout"><strong>${c.date} — ${c.kind}</strong><br>${c.text}</div>`).join('');
}
function renderChecks(){
  const mbox=$('#modelChecks'), bbox=$('#benchmarkChecks'); if(!mbox||!bbox)return;
  mbox.innerHTML=ranked().slice(0,8).map((m,i)=>`<label class="field" style="margin:5px"><input type="checkbox" value="${m.id}" ${i<5?'checked':''}> ${m.name}</label>`).join('');
  bbox.innerHTML=DATA.benchmarks.map((b,i)=>`<label class="field" style="margin:5px"><input type="checkbox" value="${b.id}" ${i<7?'checked':''}> ${b.name}</label>`).join('');
  $('#compareBtn').onclick=renderCompare; $('#resetCompareBtn').onclick=()=>{renderChecks(); renderCompare()}; renderCompare();
}
function renderCompare(){
  const mids=$$('#modelChecks input:checked').map(x=>x.value); const bids=$$('#benchmarkChecks input:checked').map(x=>x.value);
  const headers=['Model',...bids.map(id=>DATA.benchmarks.find(b=>b.id===id).name),'Composite'];
  const rows=DATA.models.filter(m=>mids.includes(m.id)).map(m=>[m.name,...bids.map(id=>m.scores[id]??'—'),fmt(modelScore(m))]);
  table($('#compareTable'), headers, rows);
}
function renderTimeline(){
  const el=$('#timeline'); if(!el)return; const months=['Jan','Feb','Mar','Apr','May','Jun'];
  el.innerHTML=months.map((mon,i)=>`<div class="month"><h3>${mon}</h3>${DATA.models.filter(m=>new Date(m.release_date).getMonth()===i).map(m=>`<div class="model-card" onclick="openModel('${m.id}')"><strong>${m.name}</strong><small>${m.release_date} · ${m.vendor}</small></div>`).join('')||'<small>No release in local seed</small>'}</div>`).join('');
  $('#csvBtn').onclick=()=>download('sota-local-models.csv', 'model,vendor,country,type,class,release_date,composite\n'+ranked().map(m=>[m.name,m.vendor,m.country,m.type,m.class,m.release_date,fmt(m.composite)].join(',')).join('\n'));
}

function koreanBenchmarkIds(){
  return (DATA.koreanBenchmarks && DATA.koreanBenchmarks.benchmark_ids) ? DATA.koreanBenchmarks.benchmark_ids : ['kmmlu','kbench_understanding','kbench_reasoning','kbench_generation','kbench_instruction','kbench_long_context','kbench_rag','kbench_safety','kbench_overall'];
}
function koreanBenchmarks(){
  const ids = new Set(koreanBenchmarkIds());
  return DATA.benchmarks.filter(b => ids.has(b.id));
}
function koreanScore(model){
  const vals = koreanBenchmarks().map(b => model.scores[b.id]).filter(Number.isFinite);
  if(!vals.length) return NaN;
  return vals.reduce((a,b)=>a+b,0)/vals.length;
}
function koreanRanked(){
  return DATA.models.map(m=>({...m,koreanComposite:koreanScore(m)})).filter(m=>Number.isFinite(m.koreanComposite)).sort((a,b)=>b.koreanComposite-a.koreanComposite);
}
function bestByKoreanBenchmark(){
  return koreanBenchmarks().map(b => {
    const best = DATA.models.map(m=>({m,score:m.scores[b.id]})).filter(x=>Number.isFinite(x.score)).sort((a,c)=> b.lower_better ? a.score-c.score : c.score-a.score)[0];
    return {benchmark:b, best:best?.m, score:best?.score};
  });
}
function renderKoreanBenchmarks(){
  if(!$('#koreanLeaderboardTable')) return;
  const kr = koreanRanked();
  const kbenches = koreanBenchmarks();
  $('#kModelCount').textContent = kr.length;
  $('#kBenchmarkCount').textContent = kbenches.length;
  $('#kTopModel').textContent = kr[0] ? kr[0].name : '—';
  $('#kUpdateBasis').textContent = (DATA.koreanBenchmarks?.update_basis_time_kst || '06:00') + ' KST';
  $('#koreanPolicyText').innerHTML = `<strong>운영 원칙:</strong> ${DATA.koreanBenchmarks?.score_policy || '검증 가능한 출처가 있는 점수만 운영 데이터로 반영합니다.'}`;
  table($('#koreanLeaderboardTable'), ['Rank','Model','Vendor','Type','한국어 종합','KMMLU','이해','추론','생성','지시 이행','장문','RAG','안전성'], kr.map((m,i)=>[
    i+1,
    `<button class="btn" onclick="openModel('${m.id}')">${m.name}</button>`,
    m.vendor,
    m.type,
    `<span class="score">${fmt(m.koreanComposite)}</span>`,
    m.scores.kmmlu ?? '—',
    m.scores.kbench_understanding ?? '—',
    m.scores.kbench_reasoning ?? '—',
    m.scores.kbench_generation ?? '—',
    m.scores.kbench_instruction ?? '—',
    m.scores.kbench_long_context ?? '—',
    m.scores.kbench_rag ?? '—',
    m.scores.kbench_safety ?? '—'
  ]));
  const dims = DATA.koreanBenchmarks?.dimensions || kbenches.map(b=>({id:b.id,name:b.name,purpose:b.description||b.category}));
  table($('#koreanBenchmarkTable'), ['ID','평가 영역','목적','현재 SOTA 후보','점수','출처 상태'], dims.map(d=>{
    const b = DATA.benchmarks.find(x=>x.id===d.id) || {id:d.id,name:d.name};
    const best = bestByKoreanBenchmark().find(x=>x.benchmark.id===d.id);
    return [b.id, b.name || d.name, d.purpose || b.description || '—', best?.best ? best.best.name : '—', best?.score ?? '—', 'Seed 또는 verified_scores.csv 기반'];
  }));
  const domainRows = bestByKoreanBenchmark().map(x=>[x.benchmark.name, x.best?.name || '—', x.best?.vendor || '—', x.score ?? '—']);
  table($('#koreanDomainTable'), ['영역','현재 최고 모델','Vendor','Score'], domainRows);
  table($('#koreanSourcePolicyTable'), ['운영 단계','설명','파일 또는 메뉴'], [
    ['1. 후보 수집','공식 리더보드, 논문, 기술보고서, 내부 평가 결과에서 후보 점수를 수집합니다.','agent/manual_ingest/verified_scores.csv'],
    ['2. 출처 검증','source_url, source_title, evidence_text, score 숫자값을 함께 기록합니다.','03_UPDATE_NOW_AI_AGENT.bat'],
    ['3. 자동 반영','검증 정책을 통과한 점수만 dashboard-data.json과 scores.json에 반영합니다.','02_INSTALL_DAILY_UPDATE_6AM_KST.bat'],
    ['4. 보고서 확인','Accepted candidates, Rejected candidates, Applied changes를 확인합니다.','05_OPEN_AI_AGENT_REPORT.bat']
  ]);
}

function renderExplorer(){const el=$('#explorerCards'); if(!el)return; el.innerHTML=ranked().map(m=>`<div class="card"><h3>${m.name}</h3><p>${m.vendor} · ${m.country} · ${m.type}</p><p><span class="badge">Composite ${fmt(m.composite)}</span> ${modelBadge(m)}</p><button class="btn" onclick="openModel('${m.id}')">Open details</button></div>`).join('');}
function renderAgentWidgets(){const el=$('#agentWidgetTable'); if(!el||!DATA.agentWidgets)return; table(el,['ID','Widget','What it shows'],DATA.agentWidgets);}
function renderCapabilities(){const el=$('#capabilityPalette'); if(!el)return; const caps=[...new Set(DATA.benchmarks.map(b=>b.category))]; el.innerHTML=caps.map(c=>`<label class="field"><input type="checkbox" value="${c}"> ${c}</label>`).join(''); $('#recommendBtn').onclick=()=>{const chosen=$$('#capabilityPalette input:checked').map(x=>x.value); const pool=ranked().map(m=>({m,score:(chosen.length?chosen:[...new Set(DATA.benchmarks.map(b=>b.category))]).map(c=>categoryScore(m,c)).filter(Number.isFinite).reduce((a,b)=>a+b,0)/(chosen.length||1)})).sort((a,b)=>b.score-a.score).slice(0,3); $('#recommendResult').innerHTML=pool.map(x=>`<div class="model-card"><strong>${x.m.name}</strong><small>Matched score ${fmt(x.score)} · ${x.m.vendor}</small></div>`).join('');};}
function openModel(id){const m=ranked().find(x=>x.id===id)||DATA.models.find(x=>x.id===id); openModal(m.name, `<p>${m.vendor} · ${m.country} · ${m.type} · ${m.class}</p><p><strong>Composite:</strong> ${fmt(m.composite??modelScore(m))}</p><div class="table-wrap"><table><thead><tr><th>Benchmark</th><th>Score</th><th>Category</th></tr></thead><tbody>${DATA.benchmarks.map(b=>`<tr><td>${b.name}</td><td>${m.scores[b.id]??'—'}</td><td>${b.category}</td></tr>`).join('')}</tbody></table></div>`)}
function openScore(mid,bid){
  const m=DATA.models.find(x=>x.id===mid), b=DATA.benchmarks.find(x=>x.id===bid);
  const src=(m.score_sources&&m.score_sources[bid])?m.score_sources[bid]:null;
  const sourceHtml=src
    ? `<p><strong>Source:</strong> <a href="${src.source_url}" target="_blank" rel="noreferrer">${src.source_title||src.source_url}</a></p><p><strong>Captured:</strong> ${src.captured_at_kst||'—'}</p><p><strong>Evidence hash:</strong> <code>${src.evidence_hash||'—'}</code></p><p><strong>Extraction:</strong> ${src.extraction_method||'—'} · confidence ${src.confidence??'—'}</p><div class="codebox">${src.evidence_text||''}</div>`
    : `<p>No local source attribution has been attached to this seed score yet. Run the AI Agent or add a verified row to agent/manual_ingest/verified_scores.csv.</p>`;
  openModal(`${m.name} — ${b.name}`, `<p><strong>Score:</strong> ${m.scores[bid]}</p><p><strong>Category:</strong> ${b.category}</p><p><strong>Direction:</strong> ${b.lower_better?'lower is better, inverted in composite':'higher is better'}</p>${sourceHtml}`)
}
function openModal(title,body){$('#modalTitle').textContent=title; $('#modalBody').innerHTML=body; $('#modal').classList.add('open')}
function initModals(){ $('#modalClose').onclick=()=>$('#modal').classList.remove('open'); $('#modal').onclick=e=>{if(e.target.id==='modal') $('#modal').classList.remove('open')}; $('#cmdBtn').onclick=openCmd; $('#cmdClose').onclick=()=>$('#cmdModal').classList.remove('open'); $('#cmdInput').oninput=renderCmd; document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openCmd();}}); $('#watchBtn').onclick=()=>alert('Watchlist is local-only in this scaffold.');}
function openCmd(){ $('#cmdModal').classList.add('open'); $('#cmdInput').value=''; renderCmd(); setTimeout(()=>$('#cmdInput').focus(),50)}
function renderCmd(){const q=($('#cmdInput').value||'').toLowerCase(); const items=[...tabs.map(t=>({type:'section',id:t[0],label:t[1]})),...DATA.models.map(m=>({type:'model',id:m.id,label:m.name})),...DATA.benchmarks.map(b=>({type:'benchmark',id:b.id,label:b.name}))].filter(x=>x.label.toLowerCase().includes(q)).slice(0,12); $('#cmdList').innerHTML=items.map(x=>`<button data-type="${x.type}" data-id="${x.id}">${x.type}: ${x.label}</button>`).join(''); $$('#cmdList button').forEach(b=>b.onclick=()=>{if(b.dataset.type==='section') go(b.dataset.id); if(b.dataset.type==='model') openModel(b.dataset.id); $('#cmdModal').classList.remove('open')});}
function redrawCharts(){if(!DATA||location.pathname.endsWith('methodology.html'))return; drawBar($('#rankChart'), ranked().slice(0,8).map(m=>m.name), ranked().slice(0,8).map(m=>m.composite)); drawPareto($('#paretoChart'), ranked().map(m=>({label:m.name,cost:m.cost_output,score:m.composite,cls:m.class}))); drawRadar($('#radarChart'), ranked()[0]); drawTrend($('#trendChart')); drawHeat($('#heatChart')); drawPareto($('#frontierChart'), ranked().filter(m=>m.class==='Frontier').map(m=>({label:m.name,cost:m.cost_output,score:m.composite,cls:m.class}))); drawBar($('#cyberChart'), ranked().slice(0,8).map(m=>m.name), ranked().slice(0,8).map(m=>m.scores.cybench)); drawBar($('#sovereignChart'), bestByCountry().map(x=>x.country), bestByCountry().map(x=>x.model.scores.kmmlu)); drawTrend($('#medicalChart')); drawBar($('#koreanLeaderboardChart'), koreanRanked().slice(0,8).map(m=>m.name), koreanRanked().slice(0,8).map(m=>m.koreanComposite)); drawKoreanRadar($('#koreanRadarChart'), koreanRanked()[0]);}
function ctxSetup(canvas){if(!canvas)return null; const dpr=window.devicePixelRatio||1; const rect=canvas.getBoundingClientRect(); canvas.width=rect.width*dpr; canvas.height=rect.height*dpr; const ctx=canvas.getContext('2d'); ctx.scale(dpr,dpr); ctx.clearRect(0,0,rect.width,rect.height); ctx.strokeStyle=getCss('--line'); ctx.fillStyle=getCss('--text'); ctx.font='12px system-ui'; return {ctx,w:rect.width,h:rect.height};}
function getCss(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()}
function drawAxes(ctx,w,h){ctx.strokeStyle=getCss('--line'); ctx.beginPath(); ctx.moveTo(45,20); ctx.lineTo(45,h-35); ctx.lineTo(w-16,h-35); ctx.stroke();}
function drawBar(canvas,labels,vals){const s=ctxSetup(canvas); if(!s)return; const {ctx,w,h}=s; drawAxes(ctx,w,h); const max=Math.max(...vals,1), bw=(w-70)/vals.length*.7; vals.forEach((v,i)=>{const x=55+i*((w-70)/vals.length); const bar=(h-65)*v/max; const g=ctx.createLinearGradient(0,h-bar,0,h); g.addColorStop(0,getCss('--brand')); g.addColorStop(1,getCss('--brand2')); ctx.fillStyle=g; ctx.fillRect(x,h-35-bar,bw,bar); ctx.fillStyle=getCss('--muted'); ctx.save(); ctx.translate(x+bw/2,h-16); ctx.rotate(-0.55); ctx.fillText(labels[i].slice(0,16),0,0); ctx.restore(); ctx.fillStyle=getCss('--text'); ctx.fillText(fmt(v),x,h-42-bar);});}
function drawPareto(canvas,points){const s=ctxSetup(canvas); if(!s)return; const {ctx,w,h}=s; drawAxes(ctx,w,h); const maxC=Math.max(...points.map(p=>p.cost),1), maxS=Math.max(...points.map(p=>p.score),1); const px=p=>45+(Math.log10(p.cost+0.01)/Math.log10(maxC+0.01))*(w-70); const py=p=>h-35-(p.score/maxS)*(h-60); const pf=pareto(points); ctx.strokeStyle=getCss('--brand'); ctx.setLineDash([6,5]); ctx.beginPath(); pf.forEach((p,i)=>{i?ctx.lineTo(px(p),py(p)):ctx.moveTo(px(p),py(p))}); ctx.stroke(); ctx.setLineDash([]); points.forEach(p=>{ctx.fillStyle=p.cls==='Edge-SLM'?getCss('--good'):(p.cls==='Sovereign'?getCss('--warn'):getCss('--brand')); ctx.beginPath(); ctx.arc(px(p),py(p),6,0,Math.PI*2); ctx.fill(); ctx.fillStyle=getCss('--muted'); ctx.fillText(p.label.slice(0,14),px(p)+8,py(p)-6);}); ctx.fillStyle=getCss('--muted'); ctx.fillText('Output price, log scale →',w-170,h-8); ctx.save(); ctx.rotate(-Math.PI/2); ctx.fillText('Composite score →',-130,16); ctx.restore();}
function drawRadar(canvas,m){const s=ctxSetup(canvas); if(!s)return; const {ctx,w,h}=s; const cats=[...new Set(DATA.benchmarks.map(b=>b.category))].slice(0,7); const cx=w/2, cy=h/2+5, r=Math.min(w,h)*.34; ctx.strokeStyle=getCss('--line'); ctx.fillStyle=getCss('--muted'); cats.forEach((c,i)=>{const a=-Math.PI/2+i*2*Math.PI/cats.length; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r); ctx.stroke(); ctx.fillText(c.slice(0,10),cx+Math.cos(a)*(r+12)-20,cy+Math.sin(a)*(r+12));}); for(let k=1;k<=4;k++){ctx.beginPath(); cats.forEach((c,i)=>{const a=-Math.PI/2+i*2*Math.PI/cats.length; const rr=r*k/4; i?ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr):ctx.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}); ctx.closePath(); ctx.stroke();} ctx.beginPath(); cats.forEach((c,i)=>{const val=categoryScore(m,c)||0; const a=-Math.PI/2+i*2*Math.PI/cats.length; const rr=r*val/100; i?ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr):ctx.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}); ctx.closePath(); ctx.fillStyle='rgba(37,99,235,.22)'; ctx.strokeStyle=getCss('--brand'); ctx.fill(); ctx.stroke(); ctx.fillStyle=getCss('--text'); ctx.fillText(m.name,18,24);}

function drawKoreanRadar(canvas,m){
  const s=ctxSetup(canvas); if(!s||!m)return; const {ctx,w,h}=s;
  const dims=[['이해','kbench_understanding'],['추론','kbench_reasoning'],['생성','kbench_generation'],['지시','kbench_instruction'],['장문','kbench_long_context'],['RAG','kbench_rag'],['안전','kbench_safety']];
  const cx=w/2, cy=h/2+5, r=Math.min(w,h)*.34;
  ctx.strokeStyle=getCss('--line'); ctx.fillStyle=getCss('--muted');
  dims.forEach((d,i)=>{const a=-Math.PI/2+i*2*Math.PI/dims.length; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r); ctx.stroke(); ctx.fillText(d[0],cx+Math.cos(a)*(r+14)-12,cy+Math.sin(a)*(r+14));});
  for(let k=1;k<=4;k++){ctx.beginPath(); dims.forEach((d,i)=>{const a=-Math.PI/2+i*2*Math.PI/dims.length; const rr=r*k/4; i?ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr):ctx.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}); ctx.closePath(); ctx.stroke();}
  ctx.beginPath(); dims.forEach((d,i)=>{const val=m.scores[d[1]]||0; const a=-Math.PI/2+i*2*Math.PI/dims.length; const rr=r*val/100; i?ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr):ctx.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}); ctx.closePath(); ctx.fillStyle='rgba(37,99,235,.22)'; ctx.strokeStyle=getCss('--brand'); ctx.fill(); ctx.stroke(); ctx.fillStyle=getCss('--text'); ctx.fillText(m.name+' · 한국어 profile',18,24);
}

function drawTrend(canvas){const s=ctxSetup(canvas); if(!s)return; const {ctx,w,h}=s; drawAxes(ctx,w,h); const pts=ranked().slice().sort((a,b)=>a.release_date.localeCompare(b.release_date)); const max=Math.max(...pts.map(p=>p.composite),1); ctx.strokeStyle=getCss('--brand'); ctx.lineWidth=2; ctx.beginPath(); pts.forEach((p,i)=>{const x=55+i*(w-85)/(pts.length-1||1); const y=h-35-p.composite/max*(h-65); i?ctx.lineTo(x,y):ctx.moveTo(x,y); ctx.fillStyle=getCss('--brand'); ctx.beginPath(); ctx.arc(x,y,4,0,Math.PI*2); ctx.fill(); ctx.fillStyle=getCss('--muted'); ctx.fillText(p.release_date.slice(5),x-12,h-16);}); ctx.stroke();}
function drawHeat(canvas){const s=ctxSetup(canvas); if(!s)return; const {ctx,w,h}=s; const cats=[...new Set(DATA.benchmarks.map(b=>b.category))].slice(0,6); const size=Math.min((w-80)/cats.length,(h-70)/cats.length); cats.forEach((a,i)=>cats.forEach((b,j)=>{const val=a===b?1:Math.max(.25,1-Math.abs(i-j)*.14); ctx.fillStyle=`rgba(37,99,235,${val})`; ctx.fillRect(58+i*size,28+j*size,size-2,size-2); if(i===0){ctx.fillStyle=getCss('--muted'); ctx.fillText(b.slice(0,10),8,48+j*size)} if(j===cats.length-1){ctx.save();ctx.translate(62+i*size,h-10);ctx.rotate(-.55);ctx.fillText(a.slice(0,10),0,0);ctx.restore();}}));}
function download(name,text){const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'})); a.download=name; a.click(); URL.revokeObjectURL(a.href)}
window.addEventListener('resize',()=>setTimeout(redrawCharts,80)); window.openModel=openModel; window.openScore=openScore; init();
