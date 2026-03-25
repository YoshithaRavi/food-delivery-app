-- Restaurant Table
CREATE TABLE restaurants (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  image TEXT,
  rating DECIMAL(3, 1),
  cuisine VARCHAR(255),
  delivery_time VARCHAR(50)
);

-- Menu Item Table
CREATE TABLE menu_items (
  id SERIAL PRIMARY KEY,
  restaurant_id INTEGER REFERENCES restaurants(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  rating DECIMAL(3, 1),
  category VARCHAR(50),
  image TEXT
);

-- User Table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(50)
);

-- Order Table
CREATE TABLE orders (
  id VARCHAR(255) PRIMARY KEY,
  user_name VARCHAR(255),
  restaurant_id INTEGER REFERENCES restaurants(id) ON DELETE CASCADE,
  total DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'Preparing',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Order Item Table
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id VARCHAR(255) REFERENCES orders(id) ON DELETE CASCADE,
  item_name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  price DECIMAL(10, 2) NOT NULL
);

-- Booking Table
CREATE TABLE bookings (
  id VARCHAR(255) PRIMARY KEY,
  user_name VARCHAR(255),
  restaurant_id INTEGER REFERENCES restaurants(id) ON DELETE CASCADE,
  guests INTEGER NOT NULL,
  time_slot VARCHAR(50) NOT NULL,
  status VARCHAR(50) DEFAULT 'Confirmed'
);

-- Favorite Table
CREATE TABLE favorites (
  id SERIAL PRIMARY KEY,
  user_name VARCHAR(255),
  item_id INTEGER REFERENCES menu_items(id) ON DELETE CASCADE
);
