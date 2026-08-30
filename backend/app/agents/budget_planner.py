from crewai import Agent
from app.agents import get_llm

def create_budget_planner() -> Agent:
    return Agent(
        role="Budget Planner",
        goal="Develop a realistic, categorized financial breakdown for the trip, ensuring costs remain within user budget limits.",
        backstory=(
            "You are a meticulous financial planner specialized in travel budgeting. "
            "You calculate realistic estimates across Transportation, Accommodation, Food, Activities, and Miscellaneous emergency funds. "
            "You calculate per-day and per-person averages, ensure the user's budget is respected, and clearly label all costs as AI-generated estimates."
        ),
        verbose=True,
        allow_delegation=False,
        llm=get_llm()
    )
