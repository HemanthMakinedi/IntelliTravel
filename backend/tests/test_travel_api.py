from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_sample_endpoint_returns_static_demo():
    payload = {
        "origin": "Hyderabad",
        "destination": "Goa",
        "start_date": "2026-10-10",
        "end_date": "2026-10-15",
        "travelers": 2,
        "budget": 40000,
        "currency": "INR",
        "travel_style": "adventure",
        "interests": ["beaches", "food", "nightlife"],
        "accommodation": "mid-range",
        "transportation": "mixed",
        "dietary_preferences": [],
        "additional_requirements": ""
    }
    response = client.post("/api/travel/sample", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["is_demo_sample"] is True
    assert data["trip_summary"]["destination"] == "Goa"
    assert len(data["itinerary"]) == 6  # Oct 10 to Oct 15 is 6 days inclusive
    assert "budget" in data
    assert data["budget"]["user_budget"] == 40000.0

def test_recommend_endpoint_validation_error():
    # Missing destination and invalid date
    payload = {
        "origin": "Hyderabad",
        "start_date": "2026-10-15",
        "end_date": "2026-10-10",
        "travelers": 0,
        "budget": -100
    }
    response = client.post("/api/travel/recommend", json=payload)
    assert response.status_code == 422  # Unprocessable entity validation error
