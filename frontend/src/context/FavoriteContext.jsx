import React, { createContext, useState, useEffect } from 'react';

export const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('fooddash_favorites');
    return saved ? JSON.parse(saved) : { restaurants: [], foods: [] };
  });

  useEffect(() => {
    localStorage.setItem('fooddash_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavoriteRestaurant = (id) => {
    setFavorites(prev => {
      const exists = prev.restaurants.includes(id);
      return {
        ...prev,
        restaurants: exists 
          ? prev.restaurants.filter(rid => rid !== id)
          : [...prev.restaurants, id]
      };
    });
  };

  const toggleFavoriteFood = (id) => {
    setFavorites(prev => {
      const exists = prev.foods.includes(id);
      return {
        ...prev,
        foods: exists 
          ? prev.foods.filter(fid => fid !== id)
          : [...prev.foods, id]
      };
    });
  };

  const isFavoriteRestaurant = (id) => favorites.restaurants.includes(id);
  const isFavoriteFood = (id) => favorites.foods.includes(id);

  return (
    <FavoriteContext.Provider value={{
      favorites,
      toggleFavoriteRestaurant,
      toggleFavoriteFood,
      isFavoriteRestaurant,
      isFavoriteFood
    }}>
      {children}
    </FavoriteContext.Provider>
  );
};
