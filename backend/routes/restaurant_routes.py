from flask import Blueprint, jsonify
from services.restaurant_service import get_all_restaurants, get_restaurant_by_id, get_menu_for_restaurant

restaurant_bp = Blueprint('restaurant_bp', __name__)

@restaurant_bp.route('/', methods=['GET'])
def get_restaurants():
    try:
        data = get_all_restaurants()
        return jsonify(data), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@restaurant_bp.route('/<int:rest_id>', methods=['GET'])
def get_restaurant(rest_id):
    try:
        data = get_restaurant_by_id(rest_id)
        if data:
            return jsonify(data), 200
        return jsonify({"error": "Restaurant not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@restaurant_bp.route('/<int:rest_id>/menu', methods=['GET'])
def get_menu(rest_id):
    try:
        data = get_menu_for_restaurant(rest_id)
        return jsonify(data), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
