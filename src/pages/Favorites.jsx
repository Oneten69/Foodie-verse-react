import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import RecipeCard from '../components/RecipeCard';
import { Link } from 'react-router-dom';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = () => {
    const saved = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(saved);
  };

  useEffect(() => {
    loadFavorites(); 
    window.addEventListener('storage', loadFavorites);
    const interval = setInterval(loadFavorites, 1000);

    return () => {
      window.removeEventListener('storage', loadFavorites);
      clearInterval(interval);
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-bold text-gray-800">💖 Favorites</h1>
        <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-bold">
          {favorites.length}
        </span>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
          <div className="text-6xl mb-4 opacity-50">📖</div>
          <h2 className="text-xl font-bold text-gray-600 mb-2">List is empty</h2>
          <p className="text-gray-400 mb-6">You haven't added anything yet.</p>
          <Link 
            to="/" 
            className="bg-orange-500 text-white px-6 py-2 rounded-full font-bold hover:bg-orange-600 transition"
          >
            Find Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default Favorites;