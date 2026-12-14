from typing import List, Optional
from pydantic import BaseModel, Field, model_validator
from datetime import datetime


class TravelRequest(BaseModel):
    origin: str = Field(..., description="Starting location, e.g. 'Hyderabad'")
    destination: str = Field(..., description="Destination city/region, e.g. 'Goa'")
    start_date: str = Field(..., description="Trip start date (YYYY-MM-DD)")
    end_date: str = Field(..., description="Trip end date (YYYY-MM-DD)")
    travelers: int = Field(1, ge=1, description="Number of travelers")
    budget: float = Field(..., gt=0, description="Total travel budget")
    currency: str = Field("INR", description="Currency symbol/code, e.g. 'INR', 'USD', 'EUR'")
    travel_style: str = Field("balanced", description="Travel style (e.g. relaxed, adventure, luxury, budget)")
    interests: List[str] = Field(default_factory=list, description="User interests (e.g. beaches, food, nightlife)")
    accommodation: str = Field("mid-range", description="Accommodation preference (budget, mid-range, luxury)")
    transportation: str = Field("mixed", description="Transportation preference (public, rental, taxi, mixed)")
    dietary_preferences: List[str] = Field(default_factory=list, description="Dietary restrictions or preferences")
    additional_requirements: Optional[str] = Field("", description="Special requirements or notes")

    @model_validator(mode="after")
    def validate_dates(self):
        try:
            start = datetime.strptime(self.start_date, "%Y-%m-%d")
            end = datetime.strptime(self.end_date, "%Y-%m-%d")
        except ValueError as exc:
            raise ValueError("Dates must be in YYYY-MM-DD format.") from exc
        if start.strftime("%Y-%m-%d") != self.start_date or end.strftime("%Y-%m-%d") != self.end_date:
            raise ValueError("Dates must be in YYYY-MM-DD format.")
        if end < start:
            raise ValueError("End date must be after or equal to start date.")
        return self


class TripSummary(BaseModel):
    title: str = Field(..., description="Catchy title for the trip")
    destination: str
    origin: str
    duration_days: int
    travelers: int
    total_budget: float
    currency: str
    travel_style: str
    key_tags: List[str] = Field(default_factory=list)


class DestinationOverview(BaseModel):
    description: str
    best_time_to_visit: str
    weather_outlook: str
    top_highlights: List[str] = Field(default_factory=list)


class MealSuggestion(BaseModel):
    breakfast: Optional[str] = None
    lunch: Optional[str] = None
    dinner: Optional[str] = None


class DayItinerary(BaseModel):
    day: int = Field(..., description="Day number (1, 2, ...)")
    title: str = Field(..., description="Day title/theme, e.g. 'North Goa Beaches & Sunsets'")
    date: Optional[str] = None
    morning: str = Field(..., description="Morning activities and timing")
    afternoon: str = Field(..., description="Afternoon activities and timing")
    evening: str = Field(..., description="Evening activities and timing")
    meals: MealSuggestion = Field(default_factory=MealSuggestion)
    estimated_cost: float = Field(0.0, description="Estimated daily spending (AI estimate)")


class ActivityItem(BaseModel):
    name: str
    category: str = Field(..., description="Category: Adventure, Food, Culture, Nature, Nightlife, Relaxation, Shopping")
    duration: str = Field(..., description="Suggested duration, e.g. '2-3 hours'")
    description: str
    estimated_cost: str = Field("Free / Nominal", description="AI estimated cost note")
    why_recommended: str = Field(..., description="Relevance to user interests")


class AccommodationGuidance(BaseModel):
    preference: str
    recommended_areas: List[str] = Field(default_factory=list)
    estimated_cost: float = Field(..., description="Total accommodation cost estimate")
    practical_tips: List[str] = Field(default_factory=list)


class TransportationGuidance(BaseModel):
    preference: str
    recommended_modes: List[str] = Field(default_factory=list)
    estimated_cost: float = Field(..., description="Total transportation cost estimate")
    local_transit_tips: List[str] = Field(default_factory=list)


class BudgetBreakdown(BaseModel):
    transportation: float = Field(..., description="Estimated total transportation cost")
    accommodation: float = Field(..., description="Estimated total accommodation cost")
    food: float = Field(..., description="Estimated total food cost")
    activities: float = Field(..., description="Estimated total activity cost")
    miscellaneous: float = Field(..., description="Estimated emergency & misc cost")
    estimated_total: float = Field(..., description="Estimated total trip cost")
    user_budget: float = Field(..., description="Original user budget")
    remaining_budget: float = Field(..., description="User budget minus estimated total")
    per_day_estimate: float = Field(..., description="Estimated average per day")
    per_person_estimate: float = Field(..., description="Estimated average per person")
    currency: str = "INR"
    disclaimer: str = "All prices are AI-generated estimates for planning purposes."


class TravelRecommendation(BaseModel):
    trip_summary: TripSummary
    destination_overview: DestinationOverview
    itinerary: List[DayItinerary]
    activities: List[ActivityItem]
    accommodation: AccommodationGuidance
    transportation: TransportationGuidance
    budget: BudgetBreakdown
    travel_tips: List[str] = Field(default_factory=list)
    assumptions: List[str] = Field(default_factory=list)
    alternatives: List[str] = Field(default_factory=list)
    is_demo_sample: bool = Field(False, description="Flag indicating if output is static sample demo data")
