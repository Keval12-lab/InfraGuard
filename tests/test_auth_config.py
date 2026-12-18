import os
import secrets
import sys
from pathlib import Path
from unittest.mock import patch

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "backend"))
from app.routes.auth import configured_users
from app.settings import Settings


@patch.dict(os.environ, clear=True)
def test_no_default_accounts():
    assert configured_users() == {}
    os.environ["INFRAGUARD_TECH_PASSWORD"] = " "
    assert configured_users() == {}


@patch.dict(os.environ, clear=True)
def test_only_configured_role_enabled():
    os.environ["INFRAGUARD_TECH_PASSWORD"] = secrets.token_urlsafe(32)
    users = configured_users()
    assert [u["role"] for u in users.values()] == ["Technician"]


@patch.dict(os.environ, {"JWT_SECRET": ""})
def test_missing_signing_secret_fails_closed():
    with pytest.raises(RuntimeError, match="JWT_SECRET"):
        Settings.from_environment()
