# Job Matching & Recommendation System

![Job Matching & Recommendation System Preview](./assets/preview.svg)

> **Career AI (MINOR PROJECT 14)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Candidates waste hours applying to mismatched roles because keyword dumps hide true skill alignment and gaps.

## Solution

Matches a candidate skill profile against structured job role requirements using weighted must-have/nice-to-have scoring, outputting ranked fit percentages, matched skills, and concrete gap recommendations.

## Key Features

- Weighted must-have (75%) + nice-to-have (25%) fit scoring
- Ranked role recommendations from curated tech openings
- Explicit matched vs missing skill gap breakdown
- Interactive custom skill editor
- Zero external API dependencies

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **Weighted Ranking**
- **Skill Taxonomy**
- **REST API**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/job-matching-recommendation.git
cd job-matching-recommendation
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4114** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4114` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
