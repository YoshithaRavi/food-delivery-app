from flask import Blueprint, request, jsonify
from services.booking_service import create_booking, get_bookings_by_user, get_bookings_by_restaurant

booking_bp = Blueprint('booking_bp', __name__)

@booking_bp.route('/', methods=['POST'])
def book_table():
    data = request.json
    user_name = data.get('user_name')
    restaurant_id = data.get('restaurant_id')
    guests = data.get('guests')
    time_slot = data.get('time_slot')

    if not user_name or not restaurant_id or not guests or not time_slot:
        return jsonify({"error": "Missing required fields"}), 400

    try:
        booking = create_booking(user_name, restaurant_id, guests, time_slot)
        return jsonify(booking), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@booking_bp.route('/', methods=['GET'])
def get_user_bookings():
    user_name = request.args.get('user_name')
    if not user_name:
        return jsonify({"error": "user_name parameter is required"}), 400
    try:
        bookings = get_bookings_by_user(user_name)
        return jsonify(bookings), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@booking_bp.route('/restaurant/<int:restaurant_id>', methods=['GET'])
def get_restaurant_bookings(restaurant_id):
    try:
        bookings = get_bookings_by_restaurant(restaurant_id)
        return jsonify(bookings), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
