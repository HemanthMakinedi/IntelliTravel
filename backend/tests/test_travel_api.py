import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.schemas.travel import TravelRequest
from app.services.travel_service import generate_sample_recommendation

client = TestClient(app)


def _payload():
    return {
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


def test_sample_endpoint_returns_static_demo():
    response = client.post("/api/travel/sample", json=_payload())
    assert response.status_code == 200
    data = response.json()
    assert data["is_demo_sample"] is True
    assert data["trip_summary"]["destination"] == "Goa"
    assert len(data["itinerary"]) == 6
    assert data["budget"]["user_budget"] == 40000.0


def test_recommend_endpoint_uses_worker_thread_and_returns_result(monkeypatch):
    import app.api.routes_travel as routes

    def fake_crew_recommendation(request: TravelRequest):
        return generate_sample_recommendation(request)

    monkeypatch.setattr(routes, "generate_crew_recommendation", fake_crew_recommendation)
    response = client.post("/api/travel/recommend", json=_payload())

    assert response.status_code == 200
    assert response.json()["is_demo_sample"] is True


def test_recommend_endpoint_validation_error():
    payload = {
        "origin": "Hyderabad",
        "start_date": "2026-10-15",
        "end_date": "2026-10-10",
        "travelers": 0,
        "budget": -100
    }
    response = client.post("/api/travel/recommend", json=payload)
    assert response.status_code == 422


def test_sample_transportation_tips_match_response_schema():
    recommendation = generate_sample_recommendation(TravelRequest(**_payload()))
    assert recommendation.transportation.local_transit_tips
    assert all("Reserve" in tip or "licensed taxis" in tip for tip in recommendation.transportation.local_transit_tips)
