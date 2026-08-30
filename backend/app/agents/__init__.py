import os
from crewai import LLM
from app.core.config import settings

def get_llm():
    """
    Constructs and returns the CrewAI LLM instance based on environment settings.
    Supports OpenAI, Gemini, Ollama, and OpenAI-compatible endpoints.
    """
    provider = settings.LLM_PROVIDER.lower()
    api_key = settings.LLM_API_KEY or os.environ.get("LLM_API_KEY") or os.environ.get("GEMINI_API_KEY") or os.environ.get("OPENAI_API_KEY")
    model_name = settings.LLM_MODEL
    base_url = settings.LLM_BASE_URL or os.environ.get("LLM_BASE_URL")

    # Pass configuration to CrewAI LLM
    kwargs = {}
    if model_name:
        kwargs["model"] = model_name
    else:
        kwargs["model"] = "gemini/gemini-1.5-flash" if provider == "gemini" else "gpt-4o-mini"
        
    if api_key:
        kwargs["api_key"] = api_key
        
    if base_url:
        kwargs["base_url"] = base_url

    return LLM(**kwargs)
