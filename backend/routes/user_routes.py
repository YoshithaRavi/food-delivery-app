from flask import Blueprint, request, jsonify
from services.user_service import create_user, get_user_by_name

user_bp = Blueprint('user_bp', __name__)

@user_bp.route('/', methods=['POST'])
def add_user():
    data = request.json
    name = data.get('name')
    phone = data.get('phone')
    if not name:
        return jsonify({"error": "Name is required"}), 400
    try:
        user = create_user(name, phone)
        return jsonify(user), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@user_bp.route('/<name>', methods=['GET'])
def get_user(name):
    try:
        user = get_user_by_name(name)
        if user:
            return jsonify(user), 200
        return jsonify({"error": "User not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500
