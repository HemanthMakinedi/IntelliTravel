from app.schemas.travel import TravelRequest
from app.services.travel_service import generate_sample_recommendation

def test_sample_recommendation_budget_math():
    req = TravelRequest(
        origin="Mumbai",
        destination="Manali",
        start_date="2026-11-01",
        end_date="2026-11-05",
        travelers=2,
        budget=50000,
        currency="INR"
    )
    rec = generate_sample_recommendation(req)
    
    assert rec.is_demo_sample is True
    assert rec.budget.user_budget == 50000.0
    assert rec.budget.estimated_total <= rec.budget.user_budget
    assert rec.budget.remaining_budget == rec.budget.user_budget - rec.budget.estimated_total
    assert rec.trip_summary.duration_days == 5
    assert len(rec.itinerary) == 5
