import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Restaurant from './pages/Restaurant';
import Cart from './pages/Cart';
import Success from './pages/Success';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import Favorites from './pages/Favorites';
import Bookings from './pages/Bookings';
import Payment from './pages/Payment';
import Login from './pages/Login';
import OwnerDashboard from './pages/OwnerDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import { CartProvider } from './context/CartContext';
import { UserProvider } from './context/UserContext';
import { OrderProvider } from './context/OrderContext';
import { FavoriteProvider } from './context/FavoriteContext';
import { BookingProvider } from './context/BookingContext';

function App() {
  return (
    <UserProvider>
      <OrderProvider>
        <FavoriteProvider>
          <BookingProvider>
            <CartProvider>
              <Navbar />
              <main>
                <Routes>
                  <Route path="/login" element={<Login />} />

                  {/* Owner Routes */}
                  <Route path="/dashboard" element={
                    <ProtectedRoute allowedRole="owner">
                      <OwnerDashboard />
                    </ProtectedRoute>
                  } />

                  {/* Customer Routes */}
                  <Route path="/" element={<ProtectedRoute allowedRole="customer"><Home /></ProtectedRoute>} />
                  <Route path="/restaurant/:id" element={<ProtectedRoute allowedRole="customer"><Restaurant /></ProtectedRoute>} />
                  <Route path="/cart" element={<ProtectedRoute allowedRole="customer"><Cart /></ProtectedRoute>} />
                  <Route path="/success" element={<ProtectedRoute allowedRole="customer"><Success /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute allowedRole="customer"><Profile /></ProtectedRoute>} />
                  <Route path="/orders" element={<ProtectedRoute allowedRole="customer"><Orders /></ProtectedRoute>} />
                  <Route path="/favorites" element={<ProtectedRoute allowedRole="customer"><Favorites /></ProtectedRoute>} />
                  <Route path="/bookings" element={<ProtectedRoute allowedRole="customer"><Bookings /></ProtectedRoute>} />
                  <Route path="/payment" element={<ProtectedRoute allowedRole="customer"><Payment /></ProtectedRoute>} />
                  <Route path="/home" element={<ProtectedRoute allowedRole="customer"><Home /></ProtectedRoute>} />
                </Routes>
              </main>
            </CartProvider>
          </BookingProvider>
        </FavoriteProvider>
      </OrderProvider>
    </UserProvider>
  );
}

export default App;
