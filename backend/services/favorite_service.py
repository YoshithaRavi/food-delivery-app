from config.db import supabase

def add_favorite(user_name, item_id):
    if not supabase: return None
    res = supabase.table('favorites').insert({'user_name': user_name, 'item_id': item_id}).execute()
    return res.data[0] if res.data else None

def get_favorites(user_name):
    if not supabase: return []
    res = supabase.table('favorites').select('*, menu_items(*)').eq('user_name', user_name).execute()
    return res.data

def remove_favorite(favorite_id):
    if not supabase: return False
    supabase.table('favorites').delete().eq('id', favorite_id).execute()
    return True
