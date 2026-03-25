from flask import Blueprint, request, jsonify
from services.favorite_service import add_favorite, get_favorites, remove_favorite

favorite_bp = Blueprint('favorite_bp', __name__)

@favorite_bp.route('/', methods=['POST'])
def create_favorite():
    data = request.json
    user_name = data.get('user_name')
    item_id = data.get('item_id')

    if not user_name or not item_id:
        return jsonify({"error": "Missing required fields"}), 400

    try:
        fav = add_favorite(user_name, item_id)
        return jsonify(fav), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@favorite_bp.route('/', methods=['GET'])
def fetch_favorites():
    user_name = request.args.get('user_name')
    if not user_name:
        return jsonify({"error": "user_name parameter is required"}), 400
    try:
        favs = get_favorites(user_name)
        return jsonify(favs), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@favorite_bp.route('/<int:fav_id>', methods=['DELETE'])
def delete_favorite(fav_id):
    try:
        success = remove_favorite(fav_id)
        if success:
            return jsonify({"message": "Deleted successfully"}), 200
        return jsonify({"error": "Failed to delete"}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500
