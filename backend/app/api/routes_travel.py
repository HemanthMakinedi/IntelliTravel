from fastapi import APIRouter, HTTPException, status
from app.schemas.travel import TravelRequest, TravelRecommendation
from app.services.travel_service import (
    generate_sample_recommendation,
    generate_crew_recommendation,
)
from app.core.logging import logger

router = APIRouter(prefix="/travel", tags=["Travel Recommendation"])


@router.post(
    "/sample",
    response_model=TravelRecommendation,
    summary="Get Static Sample Recommendation",
    description="Returns clearly labeled static demo data only. Does NOT execute CrewAI agents."
)
async def get_sample_travel_recommendation(request: TravelRequest):
    """
    Returns static sample trip recommendation data for demonstration purposes.
    Explicitly labeled with is_demo_sample = True.
    """
    logger.info(f"Serving static sample recommendation for destination: {request.destination}")
    return generate_sample_recommendation(request)


@router.post(
    "/recommend",
    response_model=TravelRecommendation,
    summary="Generate CrewAI Agentic Travel Recommendation",
    description="Executes the full 7-agent CrewAI multi-agent workflow to analyze user requirements and produce a personalized trip recommendation."
)
async def get_crewai_travel_recommendation(request: TravelRequest):
    """
    Executes the full multi-agent workflow using CrewAI.
    """
    try:
        recommendation = generate_crew_recommendation(request)
        return recommendation
    except Exception as e:
        logger.error(f"Error during travel recommendation generation: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="We couldn't generate your trip right now. Please check your AI configuration (LLM_API_KEY) and try again."
        )
