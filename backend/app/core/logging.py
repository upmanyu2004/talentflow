"""Structured logging configuration for the API process."""

import json
import logging
from datetime import datetime, timezone


class JsonFormatter(logging.Formatter):
    """Render standard log records as single-line JSON objects."""

    def format(self, record: logging.LogRecord) -> str:
        """Serialize a log record into a consistently shaped JSON event."""
        event = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
        }
        return json.dumps(event)


def configure_logging(log_level: str) -> None:
    """Configure the root logger with a structured console handler."""
    handler = logging.StreamHandler()
    handler.setFormatter(JsonFormatter())
    logging.basicConfig(level=log_level.upper(), handlers=[handler], force=True)
