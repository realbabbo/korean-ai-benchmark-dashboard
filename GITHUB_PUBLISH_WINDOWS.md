# GitHub Publication Guide for realbabbo

Target repository:

```text
https://github.com/realbabbo/korean-ai-benchmark-dashboard
```

Original source repository:

```text
https://github.com/hollobit/SOTA
```

## Important security rule

Do not type or share your GitHub password in ChatGPT, batch files, Git remotes, or terminal commands. GitHub command-line authentication should use GitHub Desktop, GitHub CLI, SSH, or a personal access token entered only into GitHub's own authentication flow.

## Recommended browser-based upload flow

1. Open GitHub in your browser.
2. Sign in as `realbabbo`.
3. Create a new public repository named `korean-ai-benchmark-dashboard`.
4. Add this description:

```text
A Korean AI benchmark localhost dashboard modified from hollobit/SOTA with source attribution.
```

5. Do not initialize the repository with a new README or LICENSE, because this package already contains `README.md`, `LICENSE`, and `NOTICE.md`.
6. Upload all files from this folder.
7. Commit with this message:

```text
Initial public release with Korean benchmark dashboard and source attribution
```

## Git command flow on Windows

Run these commands inside the unzipped `korean-ai-benchmark-dashboard` folder using Command Prompt or Windows Terminal.

```bat
git init
git branch -M main
git add .
git commit -m "Initial public release with Korean benchmark dashboard and source attribution"
git remote add origin https://github.com/realbabbo/korean-ai-benchmark-dashboard.git
git push -u origin main
```

If Git asks for authentication, do not enter your normal GitHub password. Use GitHub Desktop, GitHub CLI, SSH, or a personal access token through GitHub's official login/authentication flow.

## After publishing

Check that the repository shows these files at the top level:

```text
README.md
LICENSE
NOTICE.md
GITHUB_PUBLISH_WINDOWS.md
00_READ_ME_FIRST.txt
00_ONE_CLICK_START_AND_VERIFY_8080.bat
site/
agent/
scripts/
```

Also verify that the README clearly states that this repository is modified from `https://github.com/hollobit/SOTA`.
