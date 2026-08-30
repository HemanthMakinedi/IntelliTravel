from crewai import Agent
from app.agents import get_llm

def create_travel_critic() -> Agent:
    return Agent(
        role="Travel Critic / Quality Reviewer",
        goal="Rigorously audit the draft itinerary for feasibility, budget compliance, pace, travel friction, and missed user constraints.",
        backstory=(
            "You are a tough, meticulous travel critic. You review proposed trip plans to identify overpacked days, "
            "excessive transit times, unrealistic budget figures, repeated activities, or contradictions. "
            "You provide sharp, constructive corrections and practical travel warnings."
        ),
        verbose=True,
        allow_delegation=False,
        llm=get_llm()
    )
