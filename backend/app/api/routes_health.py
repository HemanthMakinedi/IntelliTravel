from fastapi import APIRouter
from app.core.config import settings

router = APIRouter()

@router.get("/health", summary="API Health Check")
async def health_check():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "llm_provider": settings.LLM_PROVIDER,
        "llm_configured": bool(settings.LLM_API_KEY)
    }
