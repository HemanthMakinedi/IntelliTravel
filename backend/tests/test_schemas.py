import pytest
from pydantic import ValidationError
from app.schemas.travel import TravelRequest

def test_valid_travel_request():
    req = TravelRequest(
        origin="Hyderabad",
        destination="Goa",
        start_date="2026-10-10",
        end_date="2026-10-15",
        travelers=2,
        budget=40000,
        currency="INR",
        travel_style="adventure",
        interests=["beaches", "food", "nightlife"],
        accommodation="mid-range",
        transportation="mixed"
    )
    assert req.destination == "Goa"
    assert req.travelers == 2
    assert req.budget == 40000.0

def test_invalid_date_range():
    with pytest.raises(ValidationError):
        TravelRequest(
            origin="Hyderabad",
            destination="Goa",
            start_date="2026-10-15",
            end_date="2026-10-10",  # End before start
            travelers=2,
            budget=40000
        )

def test_negative_budget():
    with pytest.raises(ValidationError):
        TravelRequest(
            origin="Hyderabad",
            destination="Goa",
            start_date="2026-10-10",
            end_date="2026-10-15",
            travelers=2,
            budget=-500
        )
