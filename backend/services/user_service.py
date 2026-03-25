from config.db import supabase

def create_user(name, phone):
    if not supabase: return None
    existing = supabase.table('users').select('*').eq('name', name).execute()
    if existing.data:
        if phone:
            res = supabase.table('users').update({'phone': phone}).eq('name', name).execute()
            return res.data[0]
        return existing.data[0]
    else:
        res = supabase.table('users').insert({'name': name, 'phone': phone}).execute()
        return res.data[0] if res.data else None

def get_user_by_name(name):
    if not supabase: return None
    res = supabase.table('users').select('*').eq('name', name).execute()
    return res.data[0] if res.data else None
