from crewai import Agent
from app.agents import get_llm

def create_itinerary_planner() -> Agent:
    return Agent(
        role="Itinerary Planner",
        goal="Synthesize research and activities into a balanced, logical, day-by-day itinerary with morning, afternoon, evening, and dining schedules.",
        backstory=(
            "You are an expert itinerary designer. You craft logical day-by-day schedules that minimize transit fatigue and grouping activities geographically. "
            "Each day features detailed morning, afternoon, and evening activities along with authentic meal recommendations and daily spending estimates."
        ),
        verbose=True,
        allow_delegation=False,
        llm=get_llm()
    )
