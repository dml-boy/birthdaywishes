import React from "react";

import { motion } from "motion/react";

interface PresencePageProps {
  onNext: () => void;
}

export function PresencePage({ onNext }: PresencePageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 px-6">
      <div className="max-w-3xl mx-auto text-center space-y-16">
        {/* First line - delayed fade in */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <p className="text-3xl md:text-5xl text-gray-700 font-light tracking-wide">
            If the world paused for one day…
          </p>
        </motion.div>

        {/* Second line - more delayed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.5 }}
        >
          <p className="text-4xl md:text-6xl text-gray-800 font-light tracking-wide">
            …it would be today.
          </p>
        </motion.div>

        {/* Third line - final reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 4.5 }}
        >
          <p className="text-3xl md:text-5xl text-blue-600 font-light tracking-wide">
            …because it's your birthday.
          </p>
        </motion.div>

        {/* Button - appears last */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 6.5 }}
        >
          <button
            onClick={onNext}
            className="mt-16 px-12 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg md:text-xl font-light rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Let me show you why.
          </button>
        </motion.div>
      </div>
    </div>
  );
}
