import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; //useNavigate
import axios from 'axios';
import { motion } from 'framer-motion';
import Loader from '../components/Loader';

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate(); //хук
  const [details, setDetails] = useState(null);
  const [activeTab, setActiveTab] = useState('ingredients');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        
        if (!res.data.meals || res.data.meals.length === 0) {
           return;
        }

        const meal = res.data.meals[0];

        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
          const ingredient = meal[`strIngredient${i}`];
          const measure = meal[`strMeasure${i}`];
          if (ingredient && ingredient.trim() !== "") {
            ingredients.push({
              id: i,
              name: ingredient,
              original: `${measure || ''} ${ingredient}`
            });
          }
        }

        const safeInstructions = (meal.strInstructions || 'No instructions available.').replace(/\r\n/g, '<br />');

        setDetails({
          title: meal.strMeal,
          image: meal.strMealThumb,
          instructions: safeInstructions, 
          summary: `Category: ${meal.strCategory || 'N/A'}, Cuisine: ${meal.strArea || 'Global'}`, 
          extendedIngredients: ingredients,
        });

      } catch (error) {
        console.error("Error loading details:", error);
      }
    };
    fetchDetails();
  }, [id]);

  if (!details) return <Loader />;

  const addToShoppingList = (ingredient) => {
    const currentList = JSON.parse(localStorage.getItem('shoppingList')) || [];
    if (!currentList.includes(ingredient)) {
      localStorage.setItem('shoppingList', JSON.stringify([...currentList, ingredient]));
      alert(`Added to list: ${ingredient}`);
    }
  };

  return (
    <motion.div 
      initial={{ x: 100, opacity: 0 }} 
      animate={{ x: 0, opacity: 1 }} 
      exit={{ x: -100, opacity: 0 }}
      className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden mb-10"
    >
      <div className="relative h-80">
        <img src={details.image} alt={details.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
          <div className="p-8 text-white">
            <h1 className="text-3xl font-bold">{details.title}</h1>
            <p className="opacity-80 mt-2">{details.summary}</p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate(-1)} // возвращает на 1 шаг назад в истории браузера
          className="absolute top-4 left-4 bg-white/30 backdrop-blur px-4 py-2 rounded-full text-white hover:bg-white/50 transition cursor-pointer flex items-center gap-2 font-medium"
        >
          ← Back
        </button>

      </div>

      <div className="p-8">
        <div className="flex gap-4 mb-6 border-b">
          <button 
            className={`pb-2 font-medium ${activeTab === 'ingredients' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-gray-400'}`}
            onClick={() => setActiveTab('ingredients')}
          >
            Ingredients
          </button>
          <button 
             className={`pb-2 font-medium ${activeTab === 'instructions' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-gray-400'}`}
             onClick={() => setActiveTab('instructions')}
          >
            Instructions
          </button>
        </div>

        {activeTab === 'ingredients' ? (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {details.extendedIngredients.map((ing) => (
              <li key={ing.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                <span className="capitalize font-medium text-gray-700">{ing.name}</span>
                <span className="text-sm text-gray-500 mr-auto ml-2">({ing.original.split(' ')[0]})</span>
                <button 
                  onClick={() => addToShoppingList(ing.original)}
                  className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full hover:bg-green-200 transition"
                >
                  + Add to list
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="prose text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: details.instructions }}></div>
        )}
      </div>
    </motion.div>
  );
};

export default RecipeDetail;