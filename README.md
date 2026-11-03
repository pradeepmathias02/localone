# Aegis — Personal AI Operating System

Aegis is a secure, voice-ready desktop assistant platform with a FastAPI control plane and a cinematic Next.js command console. It ships with authenticated AI conversation, persistent personal data, WebSocket streaming, controlled automation, Docker deployment, and an Electron desktop shell.

## Architecture

```mermaid
flowchart LR
  UI[Next.js console / Electron] -->|REST + WebSocket| API[FastAPI API]
  API --> AI[Assistant orchestration]
  API --> Auto[Policy-gated automation]
  API --> DB[(SQLite / PostgreSQL)]
  AI --> LLM[OpenAI-compatible provider]
```

## Quick start

1. Copy `.env.example` to `backend/.env` and set a strong `JWT_SECRET`.
2. `python -m venv .venv && . .venv/bin/activate`
3. `pip install -r backend/requirements.txt`
4. `cd backend && uvicorn app.main:app --reload`
5. In another terminal: `cd frontend && npm install && npm run dev`
6. Register using `POST /api/v1/auth/register`, save the returned bearer token as `aegis_token` in browser local storage, then open `http://localhost:3000`.

The interactive REST contract is at `http://localhost:8000/docs`. Start all services with `JWT_SECRET=<secret> docker compose up --build`.

## Security model

* API data routes require signed JWT bearer credentials.
* Passwords are bcrypt hashes; plaintext credentials are never stored.
* Desktop actions are deny-by-default. URL and search actions are restricted; executable launching requires an `AEGIS_ALLOWED_APPS` allowlist.
* Set production secrets through the deployment platform, enable HTTPS at the reverse proxy, and move SQLite data to PostgreSQL.

## Capabilities and extension boundaries

The service stores notes, reminders, calendar events, and long-term memories per user. The assistant preserves conversations and uses recalled memory when a hosted model key is configured. The browser client exposes a resilient command UI; the WebSocket endpoint is available for low-latency status streaming. Voice engines, calendar OAuth, WhatsApp, Playwright workflows, and plugins should run as separately permissioned adapters against the documented API rather than inside the browser process.

## Validation

Run `pytest tests/backend` from `backend` after dependencies are installed, and `npm run build` from `frontend`.
