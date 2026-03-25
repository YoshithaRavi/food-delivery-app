import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Utensils, User, LogOut } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/UserContext';
import './Navbar.css';

const Navbar = () => {
  const { totalItems } = useContext(CartContext);
  const { user, logout } = useContext(UserContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // If no role, only show basic logo
  if (!user || !user.role) {
    return (
      <nav className="navbar">
        <div className="container nav-container" style={{ justifyContent: 'center' }}>
          <div className="nav-logo">
            <Utensils className="logo-icon" />
            <span>FoodDash</span>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to={user.role === 'owner' ? '/dashboard' : '/'} className="nav-logo">
          <Utensils className="logo-icon" />
          <span>FoodDash</span>
        </Link>
        
        <div className="nav-links">
          {user.role === 'customer' && (
            <>
              <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
              <Link to="/orders" className={`nav-link ${location.pathname === '/orders' ? 'active' : ''}`}>Orders</Link>
              <Link to="/favorites" className={`nav-link ${location.pathname === '/favorites' ? 'active' : ''}`}>Favorites</Link>
            </>
          )}
          {user.role === 'owner' && (
            <>
              <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>Dashboard</Link>
            </>
          )}
        </div>

        <div className="nav-actions">
          <span className="user-greeting" style={{marginRight: '1rem', fontWeight: '500'}}>
            Hi, {user.name.split(' ')[0]}
          </span>
          {user.role === 'customer' && (
            <>
              <Link to="/profile" className="icon-btn" aria-label="Profile">
                <User size={24} />
              </Link>
              <Link to="/cart" className="cart-btn" aria-label="Cart">
                <ShoppingBag className="cart-icon" />
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </Link>
            </>
          )}
          
          <button onClick={handleLogout} className="icon-btn flex items-center justify-center" style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'inherit' }} title="Logout">
            <LogOut size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
