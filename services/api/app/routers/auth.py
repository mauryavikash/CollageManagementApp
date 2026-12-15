from fastapi import APIRouter
from pydantic import BaseModel

from app.core.security import create_access_token

router = APIRouter(prefix="/auth", tags=["auth"])


class LoginRequest(BaseModel):
    email: str
    password: str


@router.post("/login")
def login(payload: LoginRequest):
    role = "administrator" if payload.email.endswith("@admin.edu") else "student"
    token = create_access_token(payload.email, role)
    return {"access_token": token, "token_type": "bearer", "role": role}


@router.get("/me")
def me():
    return {
        "id": 1,
        "fullName": "Demo User",
        "email": "demo@college.edu",
        "role": "administrator",
    }
