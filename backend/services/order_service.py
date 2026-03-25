import time
from config.db import supabase

def create_order(user_name, restaurant_id, total, items):
    if not supabase: return None
    order_id = f"ORD-{int(time.time() * 1000)}"
    order_data = {
        'id': order_id,
        'user_name': user_name,
        'restaurant_id': restaurant_id,
        'total': total,
        'status': 'Preparing'
    }
    order_res = supabase.table('orders').insert(order_data).execute()
    
    if items and order_res.data:
        order_items_data = []
        for item in items:
            order_items_data.append({
                'order_id': order_id,
                'item_name': item.get('name', item.get('item_name', '')),
                'quantity': item.get('quantity', 1),
                'price': item.get('price', 0)
            })
        if order_items_data:
            supabase.table('order_items').insert(order_items_data).execute()
            
    return get_order_by_id(order_id)

def get_order_by_id(order_id):
    if not supabase: return None
    order_res = supabase.table('orders').select('*').eq('id', order_id).execute()
    if not order_res.data: return None
    order = order_res.data[0]
    
    items_res = supabase.table('order_items').select('*').eq('order_id', order_id).execute()
    order['items'] = items_res.data
    return order

def get_orders_by_user(user_name):
    if not supabase: return []
    res = supabase.table('orders').select('*').eq('user_name', user_name).order('created_at', desc=True).execute()
    orders = res.data
    for order in orders:
        items_res = supabase.table('order_items').select('*').eq('order_id', order['id']).execute()
        order['items'] = items_res.data
    return orders

def get_orders_by_restaurant(restaurant_id):
    if not supabase: return []
    res = supabase.table('orders').select('*').eq('restaurant_id', restaurant_id).order('created_at', desc=True).execute()
    orders = res.data
    for order in orders:
        items_res = supabase.table('order_items').select('*').eq('order_id', order['id']).execute()
        order['items'] = items_res.data
    return orders
