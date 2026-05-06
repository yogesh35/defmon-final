# 🛡️ DefMon — Enterprise Website Security Monitoring & Automated Incident Response

> **SIEM + SOAR** | **FastAPI** | **Python** | **React + Vite** | **100% Free & Open-Source Stack**

![Coverage](https://img.shields.io/badge/Coverage-100%25-brightgreen.svg)

DefMon (Defensive Monitor) continuously ingests, parses, and analyzes Apache/Nginx web server logs to detect attacks in real time, automatically responds to threats via predefined playbooks, and exposes a live SOC dashboard.

---

## 🏗️ Architecture

```
┌─────────────────┐    ┌──────────────┐    ┌─────────────────┐
│   Log Sources   │───▶│  Log Parser  │───▶│Detection Engine │
│ Apache / Nginx  │    │  (parser.py) │    │ Rule + Threshold│
└─────────────────┘    └──────────────┘    │ + Behavioral    │
                                           └────────┬────────┘
                                                    │
                              ┌──────────────────────┤
                              ▼                      ▼
                     ┌─────────────────┐   ┌─────────────────┐
                     │  Threat Intel   │   │  SOAR Playbooks │
                     │ (AbuseIPDB/CSV) │   │ Auto-Response   │
                     └─────────────────┘   └────────┬────────┘
                                                    │
                              ┌──────────────────────┤
                              ▼                      ▼
                     ┌─────────────────┐   ┌─────────────────┐
                     │   REST API +    │   │  SOC Dashboard  │
                     │   WebSocket     │   │  React + Vite   │
                     └─────────────────┘   └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose (free Community Edition)
- Python 3.11+ (for local development)

### One-Command Setup
```bash
# Clone and start
git clone <repository-url>
cd defmon
docker compose up --build
```

The API will be available at `http://localhost:8000` with auto-docs at `/docs`.

### Development Targets
```bash
make dev        # Start full stack with hot-reload
make test       # Run pytest with coverage
make lint       # Run ruff + black checks
make migrate    # Run Alembic migrations
make seed       # Generate 500 synthetic attack events
make clean      # Stop and remove all containers + volumes
```

## 📁 Project Structure

```
defmon/
├── alembic/                 # Database migrations
│   ├── env.py
│   ├── script.py.mako
│   └── versions/
│       └── 001_initial_schema.py
├── defmon/                  # Main application package
│   ├── __init__.py
│   ├── config.py            # YAML + env config loader
│   ├── database.py          # Async SQLAlchemy engine
│   ├── main.py              # FastAPI entry point
│   ├── models.py            # ORM models (6 tables)
│   ├── seed.py              # Synthetic data generator
│   ├── api/                 # REST API routes
│   ├── detection/           # Detection engine
│   ├── soar/                # SOAR playbooks + actions
│   └── utils/               # Threat intel, helpers
├── tests/                   # pytest test suite
├── data/                    # Threat intel CSV, seed logs
├── config.yaml              # Master configuration
├── docker-compose.yml       # Full-stack container setup
├── Dockerfile               # API container image
├── Makefile                 # Dev convenience targets
├── requirements.txt         # Python dependencies
└── .env.example             # Environment variable template
```

## 🗄️ Database Models

| Model      | Table         | Purpose                              |
|-----------|---------------|--------------------------------------|
| LogEntry  | log_entries   | Parsed & normalized log events       |
| Alert     | alerts        | Security alerts from detection       |
| Incident  | incidents     | SOAR-generated incident cases        |
| BlockedIP | blocked_ips   | IPs blocked by automated response    |
| AuditLog  | audit_log     | Immutable SOAR action audit trail    |
| User      | users         | RBAC users (admin/analyst/viewer)    |

## 🔒 Security

- JWT authentication with role-based access control
- All secrets via environment variables (`.env`)
- Zero credentials in source code or config files

## 📄 License

Open Source — Free for all use.
