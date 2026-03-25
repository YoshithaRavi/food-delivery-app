import React, { useContext, useState } from 'react';
import { Heart } from 'lucide-react';
import { FavoriteContext } from '../context/FavoriteContext';
import { restaurants } from '../data/mockData';
import RestaurantCard from '../components/RestaurantCard';
import FoodCard from '../components/FoodCard';
import './Favorites.css';

const Favorites = () => {
  const { favorites } = useContext(FavoriteContext);
  const [activeTab, setActiveTab] = useState('restaurants');

  const favoriteRestaurants = restaurants.filter(r => favorites.restaurants.includes(r.id));
  
  const allFoods = restaurants.flatMap(r => r.menu);
  
  const uniqueFoods = [];
  const map = new Map();
  for (const food of allFoods) {
    if(!map.has(food.id)){
        map.set(food.id, true);
        uniqueFoods.push(food);
    }
  }

  const favoriteFoods = uniqueFoods.filter(f => favorites.foods.includes(f.id));

  return (
    <div className="page-enter-active">
      <div className="container py-8">
        <h1 className="page-title mb-6">My Favorites</h1>

        <div className="tabs-container">
          <button 
            className={`tab-btn ${activeTab === 'restaurants' ? 'active' : ''}`}
            onClick={() => setActiveTab('restaurants')}
          >
            Restaurants ({favoriteRestaurants.length})
          </button>
          <button 
            className={`tab-btn ${activeTab === 'foods' ? 'active' : ''}`}
            onClick={() => setActiveTab('foods')}
          >
            Food Items ({favoriteFoods.length})
          </button>
        </div>

        {activeTab === 'restaurants' && (
          <div className="tab-content">
            {favoriteRestaurants.length > 0 ? (
              <div className="restaurants-grid">
                {favoriteRestaurants.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                  <Heart size={64} />
                </div>
                <h3 className="empty-title">No favorite restaurants</h3>
                <p className="empty-desc">You haven't saved any restaurants yet.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'foods' && (
          <div className="tab-content">
            {favoriteFoods.length > 0 ? (
              <div className="food-grid">
                {favoriteFoods.map(f => <FoodCard key={f.id} food={f} />)}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                  <Heart size={64} />
                </div>
                <h3 className="empty-title">No favorite food items</h3>
                <p className="empty-desc">You haven't saved any food items yet.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
