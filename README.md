# AntBox Product Intern Assignment

## Project: TrustDesk AI

TrustDesk AI is a proposed AI assistant for customer support. This repository contains the assignment documents, evidence folders, and a minimal Vite starter for the prototype.

**Status:** The user-research document contains three interview write-ups and their analysis. The PRD defines the proposed three-feature MVP, failure handling and four-week plan. Survey response analysis, competitor testing, usability testing and experiment results are pending. The included app remains a starter.

## Assignment Deliverables

- [01 — User Research](01_user_research.md)
- [02 — Competitive Teardown](02_competitive_teardown.md)
- [03 — PRD and Strategy](03_prd_and_strategy.md)
- [04 — Usability and Iteration (optional; pending)](04_usability_and_iteration.md)
- [05 — Metrics and Experiment](05_metrics_and_experiment.md)

## Live Prototype

Pending deployment. Replace this line with `[Open Live Demo](YOUR_NETLIFY_URL)` after deployment.

The included app is a starter screen; the product workflow still needs to be designed and implemented.

## Run Locally

Requires Node.js 22.12+ (Node.js 20.19+ also supported) and npm.

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

Netlify configuration is included: build command `npm run build`, publish directory `dist`.

## Evidence

- `assets/competitive/chatgpt/` — genuine ChatGPT test screenshots
- `assets/competitive/claude/` — genuine Claude test screenshots
- `assets/research/` — consented, anonymized research evidence
- `assets/usability/` — consented, anonymized usability evidence

Record dates, model/version labels, prompts, and actual outputs alongside screenshots. Remove personal information before committing evidence to a public repository. Do not commit API keys or confidential support tickets.

## Publish to GitHub

Create an empty public repository, then replace the placeholder URL before running:

```bash
git init
git add .
git commit -m "Initial AntBox assignment"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

If Git is already initialized, skip `git init`. If `origin` already exists, inspect it with `git remote -v` before changing it.
