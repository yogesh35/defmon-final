# DefMon

DefMon (Defensive Monitor) is a SIEM + SOAR platform for website and API security monitoring. It ingests Apache/Nginx logs, detects suspicious behavior in near real time, triggers automated response playbooks, and provides a live SOC dashboard.

## Tech Stack

- Backend: FastAPI, SQLAlchemy, Alembic
- Detection: Rule + threshold based engine
- SOAR: Automated actions and playbooks
- Frontend: React + Vite
- Observability: Prometheus + Grafana
- Runtime: Docker + Docker Compose

## Core Features

- Real-time log ingestion and parsing
- Attack pattern detection and severity scoring
- Incident generation and alert tracking
- Automated SOAR actions (for example IP blocking workflows)
- Threat intelligence enrichment via local CSV/API integrations
- JWT authentication with role-based access control
- Live dashboard widgets and WebSocket updates

## Architecture (High Level)

```
Log Sources (Apache/Nginx)
    -> Parser / Collector
    -> Detection Engine
    -> Alerts + Incidents
    -> SOAR Playbooks / Actions
    -> REST API + WebSocket
    -> React SOC Dashboard
```

## Repository

```bash
git clone https://github.com/yogesh35/defmon-final.git
cd defmon-final
```

## Quick Start (Docker)

### Prerequisites

- Docker Desktop (with Docker Compose)

### Run Full Stack

```bash
docker compose up --build
```

Services are exposed as follows (based on default compose setup):

- API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Frontend: http://localhost:5173

Stop services:

```bash
docker compose down
```

## Local Development

### Prerequisites

- Python 3.11+
- Node.js 18+

### Backend

```bash
cd defmon
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
alembic upgrade head
uvicorn defmon.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Useful Make Targets

```bash
make dev        # Start full stack for development
make test       # Run pytest (with coverage if configured)
make lint       # Run lint checks
make migrate    # Apply Alembic migrations
make seed       # Seed synthetic events
make clean      # Stop services and clean containers/volumes
```

## Project Structure

```
defmon/
├── defmon/                 # Backend application package
│   ├── api/                # API routes (alerts, auth, incidents, metrics)
│   ├── detection/          # Detection engine
│   ├── soar/               # SOAR actions and playbooks
│   ├── utils/              # Shared utilities and threat intel helpers
│   ├── main.py             # FastAPI app entry point
│   ├── models.py           # SQLAlchemy models
│   └── database.py         # DB configuration/session
├── frontend/               # React dashboard
├── alembic/                # DB migrations
├── tests/                  # Backend tests
├── docker/                 # Prometheus/Grafana configuration
├── data/                   # Threat intel data
├── docker-compose.yml
├── config.yaml
└── README.md
```

## API and Authentication

- Auth is handled via JWT tokens.
- Protected endpoints require an Authorization header using Bearer token format.
- Main API docs are available in Swagger UI at /docs.

## Testing

Run backend tests:

```bash
pytest -q
```

## Security Notes

- Store secrets in environment variables or .env files.
- Do not commit real credentials or production keys.
- Review SOAR actions before enabling aggressive auto-response in production.

## License

This project is open source. Add a LICENSE file if you want to specify an exact license (for example MIT or Apache-2.0).
