# IntelliTravel — Multi-Agent AI Travel Recommendation System

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python 3.13+](https://img.shields.io/badge/Python-3.13+-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-emerald.svg)](https://fastapi.tiangolo.com/)
[![CrewAI Framework](https://img.shields.io/badge/Agentic%20AI-CrewAI-purple.svg)](https://crewai.com/)
[![React + TypeScript](https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-blue.svg)](https://reactjs.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Styling-Tailwind%20CSS-sky.svg)](https://tailwindcss.com/)

**IntelliTravel** is a portfolio-grade multi-agent travel recommendation application built using **CrewAI**, **FastAPI**, **Pydantic v2**, and **React (TypeScript + Vite)**.

Rather than returning generic AI text paragraphs, IntelliTravel orchestrates a crew of **7 specialized AI agents** that collaborate sequentially to analyze travel constraints, conduct destination research, select categorized activities, calculate an itemized budget, construct a day-by-day timeline, audit for pacing/feasibility, and synthesize a structured recommendation.

### Problem Statement
Single-prompt LLM travel replies routinely produce unstructured walls of text, contradict user budgets, miss transit realism, and lack verifiable schema guarantees for UI rendering. **IntelliTravel** decomposes planning into a 7-role sequential CrewAI workflow validating typed Pydantic v2 JSON itineraries paired with a static zero-cost demo mode (`/api/travel/sample`).

---

## 🏗️ System Architecture

![IntelliTravel Multi-Agent CrewAI Architecture](docs/diagrams/architecture.png)

```mermaid
graph TD
    User([User / Browser]) -->|HTTP Request| Frontend[React + TypeScript + Vite Frontend]
    Frontend -->|POST /api/travel/recommend| FastAPI[FastAPI Backend Server]
    FastAPI -->|Validate Request| PydanticReq[TravelRequest Schema]
    PydanticReq --> CrewService[Travel Crew Service]
    
    subgraph CrewAI Multi-Agent Pipeline
        CrewService --> Agent1[1. Travel Requirement Analyst]
        Agent1 --> Agent2[2. Destination Research Agent]
        Agent2 --> Agent3[3. Activity & Experience Planner]
        Agent3 --> Agent4[4. Budget Planner]
        Agent4 --> Agent5[5. Itinerary Planner]
        Agent5 --> Agent6[6. Travel Critic / Reviewer]
        Agent6 --> Agent7[7. Final Travel Advisor]
    end
    
    Agent7 -->|Raw Synthesis| JSONParser[Structured Pydantic Parser]
    JSONParser -->|TravelRecommendation Response| FastAPI
    FastAPI -->|Structured JSON Response| Frontend
    Frontend -->|Render Itinerary & Visualizers| User
```

---

## 🤖 Multi-Agent CrewAI Architecture & Responsibilities

| Agent Role | Responsibilities & Focus Area |
| :--- | :--- |
| **1. Travel Requirement Analyst** | Normalizes origin, destination, budget, dates, group dynamics, travel styles, and flags conflicting constraints. |
| **2. Destination Research Agent** | Researches landmarks, hidden gems, seasonal weather expectations, and geographic nuances tailored to user interests. |
| **3. Activity & Experience Planner** | Curates categorized experiences (Adventure, Food, Culture, Nature, Nightlife, Relaxation, Shopping) with duration estimates. |
| **4. Budget Planner** | Calculates realistic itemized expenses across Transportation, Accommodation, Food, Activities, and Emergency funds. |
| **5. Itinerary Planner** | Constructs logical day-by-day schedules with Morning, Afternoon, Evening, and Dining plans to minimize travel friction. |
| **6. Travel Critic / Quality Reviewer** | Audits draft plans for excessive travel pacing, budget overruns, repeated activities, or logical contradictions. |
| **7. Final Travel Advisor** | Harmonizes all agent findings into a strictly formatted, validated Pydantic JSON response structure. |

---

## ✨ Key Features

- **7-Agent CrewAI Pipeline**: Autonomous multi-agent coordination following a sequential process model.
- **Strict Pydantic JSON Schemas**: Guarantees typed, predictable responses without unstructured raw text output.
- **Dual Mode (Dark & Light Theme)**: Seamless dark/light theme switching with CSS variables and `localStorage` persistence.
- **Static Demo Sample Endpoint (`POST /api/travel/sample`)**: Dedicated endpoint returning clearly labeled static demo sample data without triggering external LLM costs.
- **Day-by-Day Itinerary Timeline**: Interactive schedule visualization with morning, afternoon, evening, and dining badges.
- **Itemized Budget Breakdown**: Progress bar, remaining funds badge, per-day average, and per-person cost metrics.
- **Saved Trips**: Local storage persistence allowing users to bookmark and compare multiple generated trip itineraries.
- **Honest AI Labeling**: Clear labeling of all prices and weather figures as AI-generated estimates.

---

## 🛠️ Technology Stack

### Backend
- **Framework**: Python 3.13+, FastAPI, Uvicorn
- **Orchestration**: CrewAI framework, LiteLLM
- **Validation**: Pydantic v2 & Pydantic-Settings
- **Testing**: Pytest & HTTPX TestClient

### Frontend
- **Framework**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Lucide React Icons
- **State/Theme**: React Context API, `localStorage` theme & trip persistence

---

## 📁 Project Structure

```text
IntelliTravel/
├── backend/
│   ├── app/
│   │   ├── agents/           # 7 specialized CrewAI role definitions
│   │   ├── api/              # /api/health, /api/travel/sample, /api/travel/recommend
│   │   ├── core/             # Pydantic-Settings config & structured logging
│   │   ├── crew/             # CrewAI task graph & orchestrator
│   │   ├── schemas/          # Strict Pydantic v2 TravelRequest & TravelRecommendation models
│   │   └── services/         # Static demo generator & CrewAI runner
│   └── tests/                # Pytest validation suite
├── frontend/                 # React + TypeScript + Vite + Tailwind CSS UI
├── docker/                   # Backend (non-root) & Nginx Frontend Dockerfiles
├── docs/                     # Architecture diagram & live UI screenshots
├── docker-compose.yml        # Full-stack Compose definition
├── requirements.txt
├── LICENSE
└── README.md
```

---

## 📸 Application Screenshots

| Feature View | Live UI Capture |
|---|---|
| **Travel Planner Input Form** | ![Travel Planner](docs/screenshots/travel-planner.png) |
| **Multi-Agent Architecture Modal** | ![Agent Workflow Modal](docs/screenshots/agent-workflow-modal.png) |
| **Day-by-Day Itinerary & Budget Dashboard** | ![Itinerary Dashboard](docs/screenshots/itinerary-dashboard.png) |

---

## 🚀 API Reference

### 1. Health Check
```http
GET /api/health
```
**Response (200 OK):**
```json
{
  "status": "healthy",
  "service": "IntelliTravel",
  "version": "1.0.0",
  "llm_provider": "gemini",
  "llm_configured": true
}
```

### 2. Generate CrewAI Recommendation
```http
POST /api/travel/recommend
```
**Request Body:**
```json
{
  "origin": "Hyderabad",
  "destination": "Goa",
  "start_date": "2026-10-10",
  "end_date": "2026-10-15",
  "travelers": 2,
  "budget": 40000,
  "currency": "INR",
  "travel_style": "adventure",
  "interests": ["beaches", "food", "nightlife", "adventure"],
  "accommodation": "mid-range",
  "transportation": "mixed",
  "dietary_preferences": [],
  "additional_requirements": ""
}
```

### 3. Get Static Demo Sample
```http
POST /api/travel/sample
```
Returns a sample recommendation clearly marked with `"is_demo_sample": true`. Does not execute CrewAI agents.

---

## 📦 Installation & Local Setup

### Prerequisites
- Python 3.13+
- Node.js 18+ and npm

### 1. Clone & Environment Setup
```bash
git clone https://github.com/HemanthMakinedi/IntelliTravel.git
cd IntelliTravel
```

### 2. Backend Setup
```bash
# Create and activate Python virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: .\venv\Scripts\activate

# Install backend dependencies from root
pip install -r requirements.txt

# Configure Environment Variables
cp .env.example .env
```

Edit `.env` to configure your LLM provider:
```env
LLM_PROVIDER=gemini
LLM_API_KEY=your_gemini_api_key_here
LLM_MODEL=gemini/gemini-1.5-flash
```

Start the FastAPI backend server from root:
```bash
python -m uvicorn app.main:app --app-dir backend --port 8001
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

### 4. Docker Compose (Full Stack)
Create the environment file if you have not already done so, then add your LLM provider credentials to `.env`:
```bash
cp .env.example .env
docker compose up --build
```

Docker Compose reads `.env` for the backend container. Keep `.env.example` as the committed template; do not put real API keys in it.
- Frontend UI: `http://localhost:5173`
- Backend API & Docs: `http://localhost:8001/docs`

---

## 🧪 Testing & Verification

### Run Backend Tests
```bash
# Run pytest test suite
$env:PYTHONPATH="backend"; .\venv\Scripts\python -m pytest backend/tests
```

### Run Frontend Production Build
```bash
cd frontend
npm run build
```

---

## 📄 Technical Disclaimers

> [!NOTE]
> All price estimates, activity costs, and weather outlooks generated by IntelliTravel are **AI-generated planning estimates**. The system does not claim real-time integration with live airline booking GDSs, real-time hotel availability feeds, or live radar weather APIs.

---

## 🔮 Future Improvements

- Add async background job execution (SSE progress streaming as each CrewAI agent completes).
- Integrate live flight/hotel lookup tools alongside the planning agents when API credentials are configured.
- Add frontend Vitest component coverage alongside backend pytest tests.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for details.
