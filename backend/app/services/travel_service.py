import json
import re
from datetime import datetime, timedelta
from typing import Dict, Any
from app.schemas.travel import (
    TravelRequest,
    TravelRecommendation,
    TripSummary,
    DestinationOverview,
    DayItinerary,
    MealSuggestion,
    ActivityItem,
    AccommodationGuidance,
    TransportationGuidance,
    BudgetBreakdown,
)
from app.crew.travel_crew import run_travel_crew
from app.core.logging import logger


def generate_sample_recommendation(req: TravelRequest) -> TravelRecommendation:
    """
    Returns a static sample recommendation clearly marked as demo data (is_demo_sample=True).
    This endpoint does NOT invoke CrewAI execution.
    """
    # Calculate trip duration
    try:
        s_date = datetime.strptime(req.start_date, "%Y-%m-%d")
        e_date = datetime.strptime(req.end_date, "%Y-%m-%d")
        num_days = max(1, (e_date - s_date).days + 1)
    except Exception:
        num_days = 5
        s_date = datetime.now()

    dest = req.destination.strip().title() or "Goa"
    orig = req.origin.strip().title() or "Hyderabad"

    # Math for realistic budget estimates
    user_b = float(req.budget)
    transport_est = min(user_b * 0.25, 8000.0)
    accom_est = min(user_b * 0.35, 14000.0)
    food_est = min(user_b * 0.20, 7000.0)
    act_est = min(user_b * 0.12, 5000.0)
    misc_est = min(user_b * 0.08, 3000.0)
    tot_est = transport_est + accom_est + food_est + act_est + misc_est
    rem_b = max(0.0, user_b - tot_est)

    per_day = round(tot_est / num_days, 2)
    per_person = round(tot_est / req.travelers, 2)

    # Build Day Itineraries
    itinerary_days = []
    for d in range(1, num_days + 1):
        cur_date = (s_date + timedelta(days=d-1)).strftime("%Y-%m-%d")
        if d == 1:
            title = f"Arrival & Exploring {dest} Coastal Hub"
            morn = f"Arrival at {dest} airport/station from {orig}. Transfer to accommodation and check in."
            aft = f"Unwind at local beach or city center. Enjoy initial orientation walk and scenic viewpoints."
            eve = "Sunset observation followed by local evening market exploration."
            b_fast = "Welcome chai & traditional breakfast snack"
            lunch = "Local seafood or traditional thali"
            dinner = "Waterfront candlelit dining with live acoustic music"
        elif d == num_days:
            title = "Final Souvenirs & Departure"
            morn = "Leisurely breakfast, checkout, and last-minute souvenir shopping."
            aft = "Visit iconic heritage monument or relaxed cafe before departure."
            eve = f"Transfer to station/airport for journey back to {orig}."
            b_fast = "Hotel continental / local breakfast"
            lunch = "Relaxed cafe brunch"
            dinner = "In-transit meal"
        else:
            title = f"Day {d}: Immersion in Culture & Adventure"
            morn = "Early morning guided tour of historical landmarks and scenic nature spots."
            aft = "Water sports, river cruise, or local craft workshop based on user interest."
            eve = "Night market experience, street food tour, and sunset relaxation."
            b_fast = "Fresh tropical fruit & local specialty"
            lunch = "Beachside shack / heritage cafe"
            dinner = "Fine dining or popular nightlife eatery"

        itinerary_days.append(
            DayItinerary(
                day=d,
                title=title,
                date=cur_date,
                morning=morn,
                afternoon=aft,
                evening=eve,
                meals=MealSuggestion(breakfast=b_fast, lunch=lunch, dinner=dinner),
                estimated_cost=round(per_day, 2)
            )
        )

    # Sample Activities
    activities = [
        ActivityItem(
            name=f"{dest} Coastal & Sunset Trail",
            category="Nature",
            duration="3 hours",
            description=f"Guided walking tour along scenic cliffs and coastal paths in {dest}.",
            estimated_cost=f"~{req.currency} 800 per person",
            why_recommended=f"Matches your preference for {', '.join(req.interests) if req.interests else 'scenic spots'}."
        ),
        ActivityItem(
            name="Authentic Culinary & Spice Tour",
            category="Food",
            duration="2.5 hours",
            description="Interactive food tasting tour sampling authentic local delicacies and spices.",
            estimated_cost=f"~{req.currency} 1,200 per person",
            why_recommended="Tailored for food enthusiasts seeking regional culinary experiences."
        ),
        ActivityItem(
            name="Water Sports & Adventure Cove",
            category="Adventure",
            duration="4 hours",
            description="Parasailing, jet-skiing, and boat excursions with certified safety instructors.",
            estimated_cost=f"~{req.currency} 2,500 per person",
            why_recommended="Ideal for high-energy adventure experiences."
        ),
        ActivityItem(
            name="Heritage Architecture & Market Walk",
            category="Culture",
            duration="2 hours",
            description="Explore centuries-old architecture, artisan workshops, and bustling local bazaars.",
            estimated_cost="Free entry",
            why_recommended="Provides rich cultural context and souvenir opportunities."
        )
    ]

    return TravelRecommendation(
        trip_summary=TripSummary(
            title=f"Sample {num_days}-Day Trip to {dest} from {orig}",
            destination=dest,
            origin=orig,
            duration_days=num_days,
            travelers=req.travelers,
            total_budget=req.budget,
            currency=req.currency,
            travel_style=req.travel_style,
            key_tags=req.interests or ["Scenic", "Culture", "Relaxation"]
        ),
        destination_overview=DestinationOverview(
            description=f"{dest} is a vibrant travel hub offering stunning landscapes, rich culture, and diverse culinary offerings.",
            best_time_to_visit="October to March for pleasant temperatures and clear skies.",
            weather_outlook="Warm and sunny with comfortable evening breezes expected during travel dates.",
            top_highlights=[
                f"{dest} Central Heritage District",
                "Scenic Coastal Sunsets",
                "Local Artisan Markets",
                "Authentic Regional Cuisine"
            ]
        ),
        itinerary=itinerary_days,
        activities=activities,
        accommodation=AccommodationGuidance(
            preference=req.accommodation,
            recommended_areas=[f"Central {dest}", f"{dest} Beachfront / Cultural Hub"],
            estimated_cost=round(accom_est, 2),
            practical_tips=[
                "Book mid-range boutique stays 3-4 weeks in advance.",
                "Ensure accommodation provides complimentary breakfast and reliable Wi-Fi."
            ]
        ),
        transportation=TransportationGuidance(
            preference=req.transportation,
            recommended_modes=["Local Taxi/Scooter Rental", "Intercity Express Train/Flight"],
            estimated_cost=round(transport_est, 2),
            local_transit_tips=[
                f"Reserve round-trip travel between {orig} and {dest} early to secure optimal rates.",
                "Use licensed taxis or rideshare apps for daily local transit."
            ]
        ),
        budget=BudgetBreakdown(
            transportation=round(transport_est, 2),
            accommodation=round(accom_est, 2),
            food=round(food_est, 2),
            activities=round(act_est, 2),
            miscellaneous=round(misc_est, 2),
            estimated_total=round(tot_est, 2),
            user_budget=req.budget,
            remaining_budget=round(rem_b, 2),
            per_day_estimate=per_day,
            per_person_estimate=per_person,
            currency=req.currency,
            disclaimer="[STATIC DEMO SAMPLE] All cost figures are AI-generated sample estimates for illustration."
        ),
        travel_tips=[
            f"Keep digital and printed copies of ID proof for check-ins in {dest}.",
            "Stay hydrated and carry sunscreen for outdoor afternoon excursions.",
            "Carry moderate cash for local street markets and small dining shacks."
        ],
        assumptions=[
            f"Travelers depart from {orig} on {req.start_date}.",
            "Budget figures assume double occupancy accommodation for 2 travelers."
        ],
        alternatives=[
            f"Consider day trips to nearby nature reserves if staying extra days in {dest}.",
            "Opt for public bus transit to reduce local transportation costs by 40%."
        ],
        is_demo_sample=True
    )


def parse_llm_json_response(raw_text: str) -> Dict[str, Any]:
    """
    Robust JSON parser to extract valid JSON objects from LLM outputs,
    stripping markdown block headers if present.
    """
    cleaned = raw_text.strip()
    # Strip markdown ```json ... ``` code blocks
    pattern = r"```(?:json)?\s*([\s\S]*?)\s*```"
    match = re.search(pattern, cleaned, re.IGNORECASE)
    if match:
        cleaned = match.group(1).strip()

    return json.loads(cleaned)


def generate_crew_recommendation(req: TravelRequest) -> TravelRecommendation:
    """
    Triggers CrewAI multi-agent execution pipeline and returns structured TravelRecommendation.
    """
    logger.info(f"Initiating CrewAI travel recommendation generation for destination: {req.destination}")
    
    try:
        raw_output = run_travel_crew(req)
        parsed_data = parse_llm_json_response(raw_output)
        
        # Ensure is_demo_sample is False for real CrewAI runs
        parsed_data["is_demo_sample"] = False
        
        recommendation = TravelRecommendation(**parsed_data)
        logger.info("CrewAI recommendation generated and validated successfully.")
        return recommendation

    except Exception as e:
        logger.error(f"CrewAI execution or parsing failed: {str(e)}", exc_info=True)
        raise e
