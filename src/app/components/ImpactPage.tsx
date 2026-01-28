import { motion } from "motion/react";

interface ImpactPageProps {
  onNext: () => void;
}

export function ImpactPage({ onNext }: ImpactPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-slate-50 to-blue-100 px-6">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        {/* Opening question */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="text-3xl md:text-5xl text-gray-700 font-light tracking-wide mb-20">
            Do you realize the effect you have on people?
          </p>
        </motion.div>

        {/* "Because of you..." header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <p className="text-2xl md:text-4xl text-blue-600 font-light mb-16 italic">
            Because of you…
          </p>
        </motion.div>

        {/* Impact statements */}
        <div className="space-y-10 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 2.5 }}
          >
            <p className="text-2xl md:text-4xl text-gray-700 font-light">
              someone laughs more
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 3.5 }}
          >
            <p className="text-2xl md:text-4xl text-gray-700 font-light">
              someone feels heard
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 4.5 }}
          >
            <p className="text-2xl md:text-4xl text-gray-700 font-light">
              someone feels less alone
            </p>
          </motion.div>
        </div>

        {/* The reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 6 }}
          className="pt-12"
        >
          <p className="text-4xl md:text-6xl text-gray-900 font-light tracking-wide">
            That someone is me.
          </p>
        </motion.div>

        {/* Continue button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 7.5 }}
        >
          <button
            onClick={onNext}
            className="mt-16 px-12 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg md:text-xl font-light rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Continue
          </button>
        </motion.div>
      </div>
    </div>
  );
}
