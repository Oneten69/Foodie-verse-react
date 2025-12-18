import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import RecipeCard from '../components/RecipeCard';
import Loader from '../components/Loader';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const normalizeMeal = (meal) => ({
    id: meal.idMeal,
    title: meal.strMeal,
    image: meal.strMealThumb,
    readyInMinutes: Math.floor(Math.random() * 60) + 15,
    healthScore: parseInt(meal.idMeal.slice(-2)) || 50,
  });

  const fetchRandomRecipes = async (count = 9) => {
    const promises = Array.from({ length: count }).map(() => 
      axios.get('https://www.themealdb.com/api/json/v1/1/random.php')
    );
    const responses = await Promise.all(promises);
    return responses.map(res => normalizeMeal(res.data.meals[0]));
  };

  const fetchRecipes = async (searchQuery = '', selectedCategory = '') => {
    setLoading(true);
    setRecipes([]); 
    try {
      let data = [];

      if (searchQuery) {
        const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
        if (res.data.meals) {
          data = res.data.meals.map(normalizeMeal);
        }
      } 
      else if (selectedCategory) {
        const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`);
        if (res.data.meals) {
          data = res.data.meals.map(normalizeMeal);
        }
      } 
      else {
        data = await fetchRandomRecipes(9);
      }

      setRecipes(data);

    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes(); 
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setCategory(''); 
    fetchRecipes(query, ''); 
  };

  const handleCategoryChange = (e) => {
    const newCategory = e.target.value;
    setCategory(newCategory);
    setQuery('');
    fetchRecipes('', newCategory);
  };

  const loadMoreRandom = async () => {
    setLoadingMore(true);
    try {
      const newRecipes = await fetchRandomRecipes(6);
      setRecipes(prev => {
        const currentIds = new Set(prev.map(r => r.id));
        const uniqueNew = newRecipes.filter(r => !currentIds.has(r.id));
        return [...prev, ...uniqueNew];
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="space-y-8 pb-10"
    >
      <div className="text-center space-y-4 py-10 bg-gradient-to-r from-orange-100 to-red-50 rounded-3xl p-6 shadow-sm">
        <h1 className="text-4xl font-bold text-gray-800">What to cook? 🍳</h1>
        <p className="text-gray-500">Search for recipes or choose a category</p>
        
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto items-center">
          <input
            type="text"
            placeholder="Search (e.g. Pie, Beef)..."
            className="flex-1 w-full px-6 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <select 
            value={category}
            onChange={handleCategoryChange}
            className="w-full md:w-auto px-6 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-sm bg-white cursor-pointer"
          >
            <option value="">🎲 Random</option>
            <option value="Breakfast">🥞 Breakfast</option>
            <option value="Dessert">🍰 Dessert</option>
            <option value="Vegan">🥗 Vegan</option>
            <option value="Pasta">🍝 Pasta</option>
            <option value="Seafood">🦐 Seafood</option>
            <option value="Chicken">🍗 Chicken</option>
            <option value="Beef">🥩 Beef</option>
          </select>

          <button type="submit" className="w-full md:w-auto bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition shadow-lg">
            Search
          </button>
        </form>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.length > 0 ? (
              recipes.map((recipe, index) => (
                <RecipeCard key={`${recipe.id}-${index}`} recipe={recipe} />
              ))
            ) : (
               <div className="col-span-3 text-center text-gray-400 text-lg">
                 Nothing found 😔
               </div>
            )}
          </div>

          {recipes.length > 0 && (
            <div className="flex justify-center mt-10">
              <button 
                onClick={loadMoreRandom}
                disabled={loadingMore}
                className="bg-white border-2 border-orange-500 text-orange-500 px-8 py-3 rounded-full font-bold hover:bg-orange-500 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loadingMore ? 'Loading...' : 'Add Random'}
              </button>
            </div>
          )}
        </>
      )}
    </motion.div>
  );
};

export default Home;