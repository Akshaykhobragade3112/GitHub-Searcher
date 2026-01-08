import requests
from django.conf import settings
from django.core.cache import cache

GITHUB_SEARCH_URL = "https://api.github.com/search"

def fetch_from_github(search_type, text):
    url = f"{GITHUB_SEARCH_URL}/{search_type}"
    params = {"q": text}
    response = requests.get(url, params=params, timeout=10)
    response.raise_for_status()
    return response.json()

def search_github(search_type, text):
    cache_key = f"github:{search_type}:{text}"

    cached_data = cache.get(cache_key)
    if cached_data:
        return cached_data, True

    data = fetch_from_github(search_type, text)
    cache.set(cache_key, data, settings.CACHE_TTL)
    return data, False
