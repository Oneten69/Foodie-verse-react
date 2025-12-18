import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="flex flex-col justify-center items-center w-full py-20 gap-4">
      {/* кольцо */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ 
          repeat: Infinity, 
          duration: 1, 
          ease: "linear" 
        }}
        className="w-16 h-16 border-4 border-orange-100 border-t-orange-500 rounded-full shadow-sm"
      />
      
      {/* мигалка под загрузкой */}
      <motion.p 
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
        transition={{ 
          repeat: Infinity, 
          duration: 0.8, 
          repeatType: "reverse" 
        }}
        className="text-orange-400 font-medium text-sm"
      >
        Nom nom nom...
      </motion.p>
    </div>
  );
};

export default Loader;