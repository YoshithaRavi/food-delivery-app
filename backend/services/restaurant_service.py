from config.db import SUPABASE_URL, HEADERS
import requests

def get_all_restaurants():
    url = f"{SUPABASE_URL}/rest/v1/restaurants"
    res = requests.get(url, headers=HEADERS)
    return res.json()

def get_restaurant_by_id(rest_id):
    url = f"{SUPABASE_URL}/rest/v1/restaurants?id=eq.{rest_id}"
    res = requests.get(url, headers=HEADERS)
    data = res.json()
    return data[0] if data else None

def get_menu_for_restaurant(rest_id):
    url = f"{SUPABASE_URL}/rest/v1/menu_items?restaurant_id=eq.{rest_id}"
    res = requests.get(url, headers=HEADERS)
    return res.json()