"""DefMon REST API routes package."""

from defmon.api.auth import auth_router
from defmon.api.alerts import alerts_router
from defmon.api.incidents import incidents_router
from defmon.api.metrics import metrics_router
from defmon.api.websocket import ws_router

__all__ = ["auth_router", "alerts_router", "incidents_router", "metrics_router", "ws_router"]
