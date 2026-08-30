export interface TravelRequest {
  origin: string;
  destination: string;
  start_date: string;
  end_date: string;
  travelers: number;
  budget: number;
  currency: string;
  travel_style: string;
  interests: string[];
  accommodation: string;
  transportation: string;
  dietary_preferences: string[];
  additional_requirements?: string;
}

export interface MealSuggestion {
  breakfast?: string | null;
  lunch?: string | null;
  dinner?: string | null;
}

export interface DayItinerary {
  day: number;
  title: string;
  date?: string | null;
  morning: string;
  afternoon: string;
  evening: string;
  meals: MealSuggestion;
  estimated_cost: number;
}

export interface ActivityItem {
  name: string;
  category: string;
  duration: string;
  description: string;
  estimated_cost: string;
  why_recommended: string;
}

export interface AccommodationGuidance {
  preference: string;
  recommended_areas: string[];
  estimated_cost: number;
  practical_tips: string[];
}

export interface TransportationGuidance {
  preference: string;
  recommended_modes: string[];
  estimated_cost: number;
  local_transit_tips: string[];
}

export interface BudgetBreakdown {
  transportation: number;
  accommodation: number;
  food: number;
  activities: number;
  miscellaneous: number;
  estimated_total: number;
  user_budget: number;
  remaining_budget: number;
  per_day_estimate: number;
  per_person_estimate: number;
  currency: string;
  disclaimer: string;
}

export interface TripSummary {
  title: string;
  destination: string;
  origin: string;
  duration_days: number;
  travelers: number;
  total_budget: number;
  currency: string;
  travel_style: string;
  key_tags: string[];
}

export interface DestinationOverview {
  description: string;
  best_time_to_visit: string;
  weather_outlook: string;
  top_highlights: string[];
}

export interface TravelRecommendation {
  trip_summary: TripSummary;
  destination_overview: DestinationOverview;
  itinerary: DayItinerary[];
  activities: ActivityItem[];
  accommodation: AccommodationGuidance;
  transportation: TransportationGuidance;
  budget: BudgetBreakdown;
  travel_tips: string[];
  assumptions: string[];
  alternatives: string[];
  is_demo_sample: boolean;
}
