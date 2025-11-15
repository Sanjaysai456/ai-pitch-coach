import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import CTAHero from '../components/CTAHero';

export default function Dashboard() {
  const nav = useNavigate();

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.28 } }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <CTAHero onStart={() => nav('/product/prod_01')} />
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <motion.div
            className="bg-white rounded-2xl shadow-md p-6"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -6 }}
            transition={{ duration: 0.28 }}
          >
            <h3 className="text-xl font-semibold text-[#0F172A]">Start Practice</h3>
            <p className="mt-2 text-sm text-gray-600">Warm-up, record and refine your pitch.</p>
            <button
              onClick={() => nav('/product/prod_01')}
              className="mt-4 px-4 py-2 bg-[#0EA5A4] text-white rounded-lg hover:brightness-95 transition-colors"
            >
              Open Product Viewer
            </button>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl shadow-md p-6"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1, duration: 0.28 }}
            whileHover={{ y: -6 }}
          >
            <h3 className="text-xl font-semibold text-[#0F172A]">My Products</h3>
            <p className="mt-2 text-sm text-gray-600">Manage and switch between products.</p>
            <button className="mt-4 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              Coming Soon
            </button>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl shadow-md p-6"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2, duration: 0.28 }}
            whileHover={{ y: -6 }}
          >
            <h3 className="text-xl font-semibold text-[#0F172A]">Tutorial / Help</h3>
            <p className="mt-2 text-sm text-gray-600">Learn how to use the platform effectively.</p>
            <button className="mt-4 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              View Guide
            </button>
          </motion.div>
        </section>
      </main>
    </div>
  );
}