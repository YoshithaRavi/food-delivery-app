import time
from config.db import supabase

def create_booking(user_name, restaurant_id, guests, time_slot):
    if not supabase: return None
    booking_id = f"BKG-{int(time.time() * 1000)}"
    booking_data = {
        'id': booking_id,
        'user_name': user_name,
        'restaurant_id': restaurant_id,
        'guests': guests,
        'time_slot': time_slot,
        'status': 'Confirmed'
    }
    res = supabase.table('bookings').insert(booking_data).execute()
    return res.data[0] if res.data else None

def get_bookings_by_user(user_name):
    if not supabase: return []
    res = supabase.table('bookings').select('*').eq('user_name', user_name).execute()
    return res.data

def get_bookings_by_restaurant(restaurant_id):
    if not supabase: return []
    res = supabase.table('bookings').select('*').eq('restaurant_id', restaurant_id).execute()
    return res.data
