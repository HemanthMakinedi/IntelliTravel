from crewai import Crew, Process
from app.schemas.travel import TravelRequest

from app.agents.travel_requirements import create_travel_requirements_analyst
from app.agents.destination_research import create_destination_researcher
from app.agents.activity_planner import create_activity_planner
from app.agents.budget_planner import create_budget_planner
from app.agents.itinerary_planner import create_itinerary_planner
from app.agents.travel_critic import create_travel_critic
from app.agents.final_advisor import create_final_advisor

from app.crew.tasks import (
    create_travel_requirements_task,
    create_destination_research_task,
    create_activity_planner_task,
    create_budget_planner_task,
    create_itinerary_planner_task,
    create_travel_critic_task,
    create_final_advisor_task,
)

def run_travel_crew(req: TravelRequest) -> str:
    """
    Assembles and executes the CrewAI multi-agent sequential workflow.
    Returns raw output string (JSON format from Final Advisor).
    """
    # 1. Instantiate 7 Specialized Agents
    agent_requirements = create_travel_requirements_analyst()
    agent_research = create_destination_researcher()
    agent_activities = create_activity_planner()
    agent_budget = create_budget_planner()
    agent_itinerary = create_itinerary_planner()
    agent_critic = create_travel_critic()
    agent_advisor = create_final_advisor()

    # 2. Instantiate 7 Tasks
    task1 = create_travel_requirements_task(agent_requirements, req)
    task2 = create_destination_research_task(agent_research, req)
    task3 = create_activity_planner_task(agent_activities, req)
    task4 = create_budget_planner_task(agent_budget, req)
    task5 = create_itinerary_planner_task(agent_itinerary, req)
    task6 = create_travel_critic_task(agent_critic)
    task7 = create_final_advisor_task(agent_advisor, req)

    # 3. Assemble CrewAI Sequential Pipeline
    travel_crew = Crew(
        agents=[
            agent_requirements,
            agent_research,
            agent_activities,
            agent_budget,
            agent_itinerary,
            agent_critic,
            agent_advisor,
        ],
        tasks=[task1, task2, task3, task4, task5, task6, task7],
        process=Process.sequential,
        verbose=True,
    )

    # 4. Kickoff execution
    result = travel_crew.kickoff()
    return str(result)
