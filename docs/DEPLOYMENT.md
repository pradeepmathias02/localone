# Deployment

Use PostgreSQL in production and provide `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGINS`, and optionally `OPENAI_API_KEY` as managed secrets. Build with Docker Compose, terminate TLS in a reverse proxy, and restrict API ingress to the console origin. Back up the database and rotate JWT signing keys through a planned session invalidation window. Automation is intentionally local-only: deploy the API agent on the machine it is permitted to control.
