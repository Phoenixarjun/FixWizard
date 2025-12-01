import time
import random
import logging
import functools
from typing import Type, Tuple, Union

logger = logging.getLogger(__name__)

def retry_with_backoff(
    retries: int = 3,
    backoff_in_seconds: float = 1.0,
    max_backoff_in_seconds: float = 30.0,
    exceptions_to_check: Union[Type[Exception], Tuple[Type[Exception], ...]] = (Exception,),
    jitter: bool = True
):
    """
    Decorator to retry a function with exponential backoff.
    
    Args:
        retries: Maximum number of retries.
        backoff_in_seconds: Initial backoff duration.
        max_backoff_in_seconds: Maximum backoff duration.
        exceptions_to_check: Tuple of exceptions to catch and retry.
        jitter: Whether to add random jitter to the backoff.
    """
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            m_retries = retries
            m_backoff = backoff_in_seconds
            
            while True:
                try:
                    return func(*args, **kwargs)
                except exceptions_to_check as e:
                    if m_retries == 0:
                        logger.error(f"Max retries reached for {func.__name__}. Error: {e}")
                        raise e
                    
                    sleep_time = m_backoff
                    if jitter:
                        sleep_time += random.uniform(0, 1)
                    
                    logger.warning(f"Error in {func.__name__}: {e}. Retrying in {sleep_time:.2f}s... ({m_retries} retries left)")
                    time.sleep(sleep_time)
                    
                    m_retries -= 1
                    m_backoff = min(m_backoff * 2, max_backoff_in_seconds)
        return wrapper
    return decorator
