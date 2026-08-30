from crewai import Task, Agent
from app.schemas.travel import TravelRequest


def create_travel_requirements_task(agent: Agent, req: TravelRequest) -> Task:
    return Task(
        description=(
            f"Analyze the user's travel request:\n"
            f"- Origin: {req.origin}\n"
            f"- Destination: {req.destination}\n"
            f"- Dates: {req.start_date} to {req.end_date}\n"
            f"- Travelers: {req.travelers}\n"
            f"- Budget: {req.currency} {req.budget}\n"
            f"- Style: {req.travel_style}\n"
            f"- Interests: {', '.join(req.interests) if req.interests else 'General tourism'}\n"
            f"- Accommodation preference: {req.accommodation}\n"
            f"- Transportation preference: {req.transportation}\n"
            f"- Dietary preferences: {', '.join(req.dietary_preferences) if req.dietary_preferences else 'None'}\n"
            f"- Special requirements: {req.additional_requirements or 'None'}\n\n"
            f"Identify trip duration, budget per person, and key travel goals. Highlight constraints or conflicts."
        ),
        expected_output="A structured Travel Requirement Profile detailing core parameters, constraints, and target trip vision.",
        agent=agent,
    )


def create_destination_research_task(agent: Agent, req: TravelRequest) -> Task:
    return Task(
        description=(
            f"Research the destination '{req.destination}' for a traveler departing from '{req.origin}'.\n"
            f"Focus on interests: {', '.join(req.interests) if req.interests else 'Top tourist spots'}.\n"
            f"Identify top landmarks, seasonal weather for the travel period ({req.start_date}), local cultural tips, "
            f"and hidden gems suited for {req.travelers} traveler(s) with a {req.travel_style} travel style."
        ),
        expected_output="Detailed destination research covering top attractions, seasonal outlook, local nuances, and hidden gems.",
        agent=agent,
    )


def create_activity_planner_task(agent: Agent, req: TravelRequest) -> Task:
    return Task(
        description=(
            f"Curate specific activities and experiences in '{req.destination}' matching user interests: {req.interests}.\n"
            f"Categorize activities into Adventure, Food, Culture, Nature, Nightlife, Relaxation, or Shopping.\n"
            f"For each activity, specify duration, why it matches user interests, and an estimated cost range in {req.currency}."
        ),
        expected_output="A list of categorized activities with duration, cost estimates, and relevance descriptions.",
        agent=agent,
    )


def create_budget_planner_task(agent: Agent, req: TravelRequest) -> Task:
    return Task(
        description=(
            f"Build a realistic budget breakdown for a total user budget of {req.currency} {req.budget} "
            f"for {req.travelers} traveler(s) over the trip duration.\n"
            f"Allocate expenses to Transportation, Accommodation ({req.accommodation}), Food, Activities, and Miscellaneous.\n"
            f"Calculate estimated total, remaining budget, daily average, and per-person average."
        ),
        expected_output="A detailed budget allocation breakdown with per-person and per-day metrics.",
        agent=agent,
    )


def create_itinerary_planner_task(agent: Agent, req: TravelRequest) -> Task:
    return Task(
        description=(
            f"Construct a day-by-day itinerary for '{req.destination}' starting {req.start_date} to {req.end_date}.\n"
            f"For every day, provide a title theme, Morning activities, Afternoon activities, Evening activities, "
            f"Breakfast/Lunch/Dinner food suggestions, and estimated daily spending in {req.currency}."
        ),
        expected_output="A complete day-by-day schedule with morning, afternoon, evening, meal suggestions, and daily cost estimates.",
        agent=agent,
    )


def create_travel_critic_task(agent: Agent) -> Task:
    return Task(
        description=(
            "Review the proposed destination research, activity list, budget breakdown, and day-by-day itinerary.\n"
            "Audit for:\n"
            "1. Unrealistic schedules or excessive transit time\n"
            "2. Budget overruns or mismatch with user's financial limit\n"
            "3. Repetitive activities or missing user interests\n"
            "4. Logical ordering and daily pacing.\n"
            "Output clear quality feedback and required adjustments."
        ),
        expected_output="Critical feedback report highlighting adjustments for pacing, budget, and travel logistics.",
        agent=agent,
    )


def create_final_advisor_task(agent: Agent, req: TravelRequest) -> Task:
    return Task(
        description=(
            "Synthesize all previous agent findings, budget calculations, itinerary schedules, and critic recommendations.\n"
            "Generate a complete, valid JSON output adhering EXACTLY to the following structure:\n\n"
            "{\n"
            '  "trip_summary": {\n'
            '    "title": "string",\n'
            '    "destination": "' + req.destination + '",\n'
            '    "origin": "' + req.origin + '",\n'
            '    "duration_days": int,\n'
            '    "travelers": ' + str(req.travelers) + ',\n'
            '    "total_budget": ' + str(req.budget) + ',\n'
            '    "currency": "' + req.currency + '",\n'
            '    "travel_style": "' + req.travel_style + '",\n'
            '    "key_tags": ["tag1", "tag2"]\n'
            '  },\n'
            '  "destination_overview": {\n'
            '    "description": "string",\n'
            '    "best_time_to_visit": "string",\n'
            '    "weather_outlook": "string",\n'
            '    "top_highlights": ["highlight1", "highlight2"]\n'
            '  },\n'
            '  "itinerary": [\n'
            '    {\n'
            '      "day": 1,\n'
            '      "title": "Day 1 Theme",\n'
            '      "date": "' + req.start_date + '",\n'
            '      "morning": "Morning schedule",\n'
            '      "afternoon": "Afternoon schedule",\n'
            '      "evening": "Evening schedule",\n'
            '      "meals": {"breakfast": "...", "lunch": "...", "dinner": "..."},\n'
            '      "estimated_cost": 5000\n'
            '    }\n'
            '  ],\n'
            '  "activities": [\n'
            '    {\n'
            '      "name": "Activity Name",\n'
            '      "category": "Adventure|Food|Culture|Nature|Nightlife|Relaxation|Shopping",\n'
            '      "duration": "2-3 hours",\n'
            '      "description": "...",\n'
            '      "estimated_cost": "...",\n'
            '      "why_recommended": "..."\n'
            '    }\n'
            '  ],\n'
            '  "accommodation": {\n'
            '    "preference": "' + req.accommodation + '",\n'
            '    "recommended_areas": ["Area 1", "Area 2"],\n'
            '    "estimated_cost": 15000,\n'
            '    "practical_tips": ["tip1", "tip2"]\n'
            '  },\n'
            '  "transportation": {\n'
            '    "preference": "' + req.transportation + '",\n'
            '    "recommended_modes": ["mode1", "mode2"],\n'
            '    "estimated_cost": 8000,\n'
            '    "local_transit_tips": ["tip1", "tip2"]\n'
            '  },\n'
            '  "budget": {\n'
            '    "transportation": 8000,\n'
            '    "accommodation": 15000,\n'
            '    "food": 7000,\n'
            '    "activities": 5000,\n'
            '    "miscellaneous": 3000,\n'
            '    "estimated_total": 38000,\n'
            '    "user_budget": ' + str(req.budget) + ',\n'
            '    "remaining_budget": 2000,\n'
            '    "per_day_estimate": 7600,\n'
            '    "per_person_estimate": 19000,\n'
            '    "currency": "' + req.currency + '",\n'
            '    "disclaimer": "All prices are AI-generated estimates for planning purposes."\n'
            '  },\n'
            '  "travel_tips": ["tip1", "tip2"],\n'
            '  "assumptions": ["assumption1", "assumption2"],\n'
            '  "alternatives": ["alternative1", "alternative2"]\n'
            "}\n\n"
            "Return ONLY the valid raw JSON string. Do not include markdown code block formatting like ```json unless wrapping the JSON cleanly."
        ),
        expected_output="Valid JSON string adhering strictly to the TravelRecommendation schema structure.",
        agent=agent,
    )
