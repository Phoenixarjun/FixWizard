import logging
import os
from typing import Any, Optional
from langchain_openai import ChatOpenAI
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_community.utilities import SerpAPIWrapper
from src.config import settings
from src.utils.retry import retry_with_backoff

logger = logging.getLogger(__name__)

@retry_with_backoff(retries=3, backoff_in_seconds=2.0)
def get_llm(model_name: str = "gpt-4-turbo", temperature: float = 0.0) -> Any:
    """
    Returns a LangChain chat model based on the model_name.
    Supports: OpenAI (gpt-*) and Google (gemini-*).
    """
    try:
        return _create_llm(model_name, temperature)
    except Exception as e:
        logger.error(f"Failed to initialize requested model {model_name}: {e}")
        
        # Fallback Strategy
        fallbacks = ["gemini-pro"]
        for fallback in fallbacks:
            if fallback == model_name: continue
            
            logger.info(f"Attempting fallback to {fallback}...")
            try:
                return _create_llm(fallback, temperature)
            except Exception as fallback_error:
                logger.warning(f"Fallback to {fallback} failed: {fallback_error}")
        
        raise RuntimeError("All LLM initialization attempts failed.")

def _create_llm(model_name: str, temperature: float) -> Any:
    if not model_name:
        model_name = settings.DEFAULT_MODEL

    if model_name.startswith("gpt"):
        if not settings.OPENAI_API_KEY:
            raise ValueError("OPENAI_API_KEY not set")
        return ChatOpenAI(
            model=model_name,
            temperature=temperature,
            api_key=settings.OPENAI_API_KEY
        )
    
    elif model_name.startswith("gemini"):
        if not settings.GOOGLE_API_KEY:
            raise ValueError("GOOGLE_API_KEY not set")
        return ChatGoogleGenerativeAI(
            model=model_name,
            temperature=temperature,
            google_api_key=settings.GOOGLE_API_KEY,
            convert_system_message_to_human=True
        )
        
    else:
        # Default fallback to GPT-4 if unknown prefix
        logger.warning(f"Unknown model prefix for {model_name}, defaulting to GPT-4")
        if settings.OPENAI_API_KEY:
             return ChatOpenAI(model="gpt-4-turbo", temperature=temperature, api_key=settings.OPENAI_API_KEY)
        raise ValueError(f"Unsupported model: {model_name}")

def search_web(query: str) -> str:
    """
    Performs a web search using SerpAPI.
    """
    api_key = os.getenv("SERPAPI_API_KEY")
    if not api_key:
        return "SerpAPI key not configured. Cannot perform search."
    
    try:
        search = SerpAPIWrapper(serpapi_api_key=api_key)
        return search.run(query)
    except Exception as e:
        return f"Error performing web search: {str(e)}"
