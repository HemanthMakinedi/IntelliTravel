from crewai import Agent
from app.agents import get_llm

def create_final_advisor() -> Agent:
    return Agent(
        role="Final Travel Advisor",
        goal="Synthesize all agent insights, critic reviews, and user requirements into a unified, high-quality, JSON-formatted travel recommendation.",
        backstory=(
            "You are a premier chief travel advisor. You harmonize inputs from requirement analysts, destination researchers, "
            "activity planners, budget auditors, itinerary designers, and quality critics. "
            "Your output must be a pristine, structured JSON object following the strict schema requested."
        ),
        verbose=True,
        allow_delegation=False,
        llm=get_llm()
    )
