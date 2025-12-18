import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const RecipeCard = ({ recipe }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const exists = favorites.some(fav => fav.id === recipe.id);
    setIsFavorite(exists);
  }, [recipe.id]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const exists = favorites.some(fav => fav.id === recipe.id);

    let newFavorites;
    if (exists) {
      newFavorites = favorites.filter(fav => fav.id !== recipe.id);
      setIsFavorite(false);
    } else {
      newFavorites = [...favorites, recipe];
      setIsFavorite(true);
    }

    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden relative group hover:shadow-xl transition-all cursor-pointer"
    >
      <Link to={`/recipe/${recipe.id}`}>
        <div className="relative h-48 overflow-hidden">
          <img 
            src={recipe.image} 
            alt={recipe.title} 
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          
          <button 
            onClick={toggleFavorite}
            className="absolute top-2 right-2 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:bg-white active:scale-95 transition-all z-20"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill={isFavorite ? "#ef4444" : "none"} 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke={isFavorite ? "#ef4444" : "currentColor"} 
              className="w-6 h-6 transition-colors duration-300"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>

          {recipe.readyInMinutes && (
             <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-xs font-bold text-white backdrop-blur-md">
               ⏱ {recipe.readyInMinutes} min
             </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="font-bold text-lg truncate text-gray-800" title={recipe.title}>
            {recipe.title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
             💚 Health Score: {recipe.healthScore || '?'}%
          </p>
        </div>
      </Link>
    </motion.article>
  );
};

export default RecipeCard;