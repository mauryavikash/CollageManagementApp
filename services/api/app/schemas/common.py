from typing import Any

from pydantic import BaseModel


class APIResponse(BaseModel):
    status: str = "ok"
    data: Any
