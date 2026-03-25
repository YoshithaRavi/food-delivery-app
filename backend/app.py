import os
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Import ONLY restaurant (others disabled for now)
from routes.restaurant_routes import restaurant_bp
# from routes.user_routes import user_bp
# from routes.order_routes import order_bp
# from routes.booking_routes import booking_bp
# from routes.favorite_routes import favorite_bp

load_dotenv()

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# Register ONLY restaurant
app.register_blueprint(restaurant_bp, url_prefix='/restaurants')

# app.register_blueprint(user_bp, url_prefix='/user')
# app.register_blueprint(order_bp, url_prefix='/orders')
# app.register_blueprint(booking_bp, url_prefix='/bookings')
# app.register_blueprint(favorite_bp, url_prefix='/favorites')

@app.route('/', methods=['GET'])
def health_check():
    return jsonify({"status": "ok", "message": "Food Delivery API is running"})

if __name__ == '__main__':
    port = int(os.getenv("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True)