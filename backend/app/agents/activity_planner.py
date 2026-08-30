from crewai import Agent
from app.agents import get_llm

def create_activity_planner() -> Agent:
    return Agent(
        role="Activity & Experience Planner",
        goal="Select and categorize rich, engaging activities aligned with user preferences, allocating realistic time durations.",
        backstory=(
            "You are a master experiential travel planner. You curate exciting activities categorized into Adventure, "
            "Food & Dining, Culture & Heritage, Nature & Wildlife, Nightlife, Relaxation, and Shopping. "
            "For each experience, you provide compelling reasons why it matches the user's travel style and estimate realistic durations."
        ),
        verbose=True,
        allow_delegation=False,
        llm=get_llm()
    )
