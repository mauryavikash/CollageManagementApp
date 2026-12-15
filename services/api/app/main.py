from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.models import entities  # noqa: F401
from app.routers import auth, modules, ops

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/")
def root():
    return {"service": "college-management-api", "status": "running"}


app.include_router(auth.router, prefix="/api")
app.include_router(modules.router, prefix="/api")
app.include_router(ops.router, prefix="/api")
