from fastapi import APIRouter

router = APIRouter(prefix="/ops", tags=["ops"])


@router.get("/health")
def health():
    return {"status": "ok"}


@router.post("/backup")
def trigger_backup():
    return {"status": "queued", "message": "Backup workflow initiated"}


@router.post("/restore")
def trigger_restore():
    return {"status": "queued", "message": "Restore workflow initiated"}
