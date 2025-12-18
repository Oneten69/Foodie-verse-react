import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Loader from '../components/Loader';

const Tools = () => {
  // переменные для BMI
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [bmiStatus, setBmiStatus] = useState(null);
  const [shoppingList, setShoppingList] = useState([]);
  const [weeklyPlan, setWeeklyPlan] = useState([]);
  const [loadingPlan, setLoadingPlan] = useState(false);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem('shoppingList')) || [];
    setShoppingList(savedList);
    generateWeeklyMenu(); 
  }, []);

  // логика BMI калькулятора
  const calculateBMI = () => {
    if (weight > 0 && height > 0) {
      const hInMeters = height / 100;
      const val = (weight / (hInMeters * hInMeters)).toFixed(1);
      setBmi(val);

      // Определение категории BMI
      let status = { text: '', color: '' };
      
      if (val < 18.5) {
        status = { text: 'Дефицит массы тела 🔵', color: 'text-blue-500' };
      } else if (val >= 18.5 && val < 25) {
        status = { text: 'Нормальный вес 🟢', color: 'text-green-500' };
      } else if (val >= 25 && val < 30) {
        status = { text: 'Избыточный вес 🟡', color: 'text-yellow-600' };
      } else {
        status = { text: 'Ожирение 🔴', color: 'text-red-500' };
      }
      
      setBmiStatus(status);

    } else {
      alert("Введите корректные данные (положительные числа)!");
    }
  };

  // логика списка покупок
  const clearList = () => {
    localStorage.removeItem('shoppingList');
    setShoppingList([]);
  };

  // логика недельного меню
  const generateWeeklyMenu = async () => {
    const savedPlan = JSON.parse(localStorage.getItem('weeklyPlan'));
    const savedDate = localStorage.getItem('planDate');
    const today = new Date().toDateString();

    if (savedPlan && savedDate === today) {
      setWeeklyPlan(savedPlan);
      return;
    }

    setLoadingPlan(true);
    try {
      const promises = Array.from({ length: 7 }).map(() => 
        axios.get('https://www.themealdb.com/api/json/v1/1/random.php')
      );
      const responses = await Promise.all(promises);
      const newPlan = responses.map((res, index) => ({
        day: days[index],
        meal: res.data.meals[0]
      }));

      setWeeklyPlan(newPlan);
      localStorage.setItem('weeklyPlan', JSON.stringify(newPlan));
      localStorage.setItem('planDate', today);
    } catch (error) {
      console.error("Failed to generate plan", error);
    } finally {
      setLoadingPlan(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col gap-4 h-[calc(100vh-220px)] min-h-[500px] overflow-hidden"
    >
      <div className="grid md:grid-cols-2 gap-4 h-[35%] min-h-[200px]">
        
        {/* калькулятор BMI */}
        <div className="bg-white p-4 rounded-3xl shadow-lg border border-orange-100 flex flex-col justify-center overflow-auto">
          <h2 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
            🧮 BMI Calculator
          </h2>
          <div className="flex gap-3 mb-2">
            <div className="flex-1">
              <label className="text-xs text-gray-500">Weight (kg)</label>
              <input 
                type="number" 
                value={weight} 
                onChange={e => setWeight(e.target.value)}
                className="w-full p-2 bg-gray-50 rounded-lg outline-none border focus:border-orange-300" 
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500">Height (cm)</label>
              <input 
                type="number" 
                value={height} 
                onChange={e => setHeight(e.target.value)}
                className="w-full p-2 bg-gray-50 rounded-lg outline-none border focus:border-orange-300" 
              />
            </div>
          </div>
          
          <button onClick={calculateBMI} className="bg-gray-800 text-white py-2 rounded-lg font-bold hover:bg-gray-700 transition text-sm mb-2">
            Check Result
          </button>

          {/* результат с категорией */}
          {bmi && (
            <div className="text-center animate-pulse">
               <div className="text-2xl font-black text-gray-800">{bmi}</div>
               {bmiStatus && (
                 <div className={`text-sm font-bold ${bmiStatus.color}`}>
                   {bmiStatus.text}
                 </div>
               )}
            </div>
          )}
        </div>

        {/* шопинг лист */}
        <div className="bg-white p-4 rounded-3xl shadow-lg border border-green-100 flex flex-col overflow-hidden">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              🛒 Shopping List
            </h2>
            <button onClick={clearList} className="text-xs text-red-500 hover:underline">Clear</button>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {shoppingList.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-400 text-xs italic">
                Empty... Add from recipes!
              </div>
            ) : (
              <ul className="space-y-1">
                {shoppingList.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg text-xs">
                    <input type="checkbox" className="accent-green-500" />
                    <span className="truncate">{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-lg border border-blue-100 overflow-hidden flex flex-col">
        <div className="p-3 border-b border-gray-100 flex justify-between items-center bg-blue-50/50">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            📅 Weekly Meal Plan
          </h2>
          <button 
            onClick={() => { localStorage.removeItem('planDate'); generateWeeklyMenu(); }} 
            className="text-xs bg-white border border-gray-200 px-3 py-1 rounded-full hover:bg-blue-50 transition"
          >
            🔄 Regenerate
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
          {loadingPlan ? (
             <div className="h-full flex items-center justify-center">
                <Loader />
             </div>
          ) : (
            <div className="grid gap-2">
              {weeklyPlan.map((item, index) => (
                <Link 
                  to={`/recipe/${item.meal.idMeal}`} 
                  key={index}
                  className="group flex items-center bg-gray-50 hover:bg-blue-50 p-2 rounded-xl transition-colors border border-transparent hover:border-blue-200"
                >
                  <div className="w-20 font-bold text-xs text-gray-400 group-hover:text-blue-500 pl-1">
                    {item.day}
                  </div>
                  <div className="w-px h-6 bg-gray-200 mx-3"></div>
                  <div className="flex items-center gap-3 flex-1 overflow-hidden">
                    <img 
                      src={item.meal.strMealThumb} 
                      alt={item.meal.strMeal} 
                      className="w-8 h-8 rounded-full object-cover border border-white shadow-sm"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-800 truncate text-sm group-hover:text-blue-700 transition-colors">
                        {item.meal.strMeal}
                      </h4>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

    </motion.div>
  );
};

export default Tools;