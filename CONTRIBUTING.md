# Contributing to OfferGuard AI

Thank you for your interest in improving OfferGuard AI! Here's how to get
started.

## Development Setup

```bash
# 1. Clone the repository
git clone https://github.com/godjanith/offerguard-ai.git
cd offerguard-ai

# 2. Install backend dependencies
cd backend && npm install

# 3. Install frontend dependencies
cd ../frontend && npm install

# 4. Configure environment variables
cd ..
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY (optional)

# 5. Start development servers
cd backend && npm run dev    # Express on :5000
cd ../frontend && npm run dev # Vite on :5173
```

## Project Structure

```
offerguard-ai/
├── backend/          # Node.js + Express + TypeScript API
├── frontend/         # React + Vite + Tailwind UI
├── skill/            # Standalone AI agent skill package
│   ├── SKILL.md      # Agent instructions
│   ├── scripts/      # Headless CLI scanner
│   └── README.md     # Skill documentation
└── docs/             # Architecture & security docs
```

## Guidelines

1. **Never commit secrets.** API keys, tokens, and credentials must stay in
   `.env` (which is gitignored). Use `.env.example` for documenting required
   variables with empty placeholder values.

2. **Keep the skill standalone.** The `skill/` directory must remain
   self-contained with zero required dependencies. Do not add imports from
   `backend/` into `skill/scripts/`.

3. **Test your changes.** Run the CLI scanner tests before submitting:
   ```bash
   cd skill && npm run test:scam && npm run test:legit
   ```

4. **Follow existing code style.** TypeScript strict mode in the backend,
   CommonJS in the skill scripts.

## Reporting Issues

- **Bugs:** Open a GitHub issue with reproduction steps.
- **Security vulnerabilities:** See [SECURITY.md](SECURITY.md) — do NOT open
  public issues for security concerns.
