from flask import Blueprint, request, jsonify
from services.order_service import create_order, get_orders_by_user, get_orders_by_restaurant

order_bp = Blueprint('order_bp', __name__)

@order_bp.route('/', methods=['POST'])
def place_order():
    data = request.json
    user_name = data.get('user_name')
    restaurant_id = data.get('restaurant_id')
    total = data.get('total')
    items = data.get('items', [])
    
    if not user_name or not restaurant_id or total is None:
        return jsonify({"error": "Missing required fields"}), 400
        
    try:
        order = create_order(user_name, restaurant_id, total, items)
        return jsonify(order), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@order_bp.route('/', methods=['GET'])
def get_user_orders():
    user_name = request.args.get('user_name')
    if not user_name:
        return jsonify({"error": "user_name parameter is required"}), 400
    try:
        orders = get_orders_by_user(user_name)
        return jsonify(orders), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@order_bp.route('/restaurant/<int:restaurant_id>', methods=['GET'])
def get_restaurant_orders(restaurant_id):
    try:
        orders = get_orders_by_restaurant(restaurant_id)
        return jsonify(orders), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
