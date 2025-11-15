import React from 'react';
import { motion } from 'framer-motion';

export default function CTAHero({ onStart }) {
  return (
    <motion.div
      className="bg-gradient-to-r from-[#0EA5A4] to-[#7C3AED] rounded-2xl p-8 text-white text-center"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.28 }}
    >
      <h1 className="text-4xl font-bold mb-4">
        Master Your Product Pitch
      </h1>
      <p className="text-lg mb-6 opacity-90">
        Practice, record, and get AI-powered feedback to perfect your investor presentations
      </p>
      <button
        onClick={onStart}
        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0EA5A4] rounded-lg font-medium hover:bg-gray-50 transition-colors"
      >
        Start Practicing
      </button>
    </motion.div>
  );
}