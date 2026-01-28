import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

interface WelcomePageProps {
  onEnter: () => void;
}

export function WelcomePage({ onEnter }: WelcomePageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-pink-100 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 text-8xl"
          animate={{ 
            rotate: [0, 10, 0, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🌸
        </motion.div>
        <motion.div
          className="absolute bottom-32 right-20 text-9xl"
          animate={{ 
            rotate: [0, -10, 0, 10, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          💖
        </motion.div>
        <motion.div
          className="absolute top-1/3 right-1/4 text-7xl"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0, -5, 0]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute bottom-1/4 left-1/4 text-6xl"
          animate={{ 
            y: [0, -15, 0],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🎉
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.2,
          }}
          className="mb-8"
        >
          <div className="text-9xl mb-4">🎂</div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl mb-6"
        >
          Happy Birthday,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-pink-500">
            My Best Friend
          </span>
          <span className="inline-block ml-3">🎉💖</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-2xl md:text-3xl text-purple-700 mb-12"
        >
          Today is all about <span className="italic">YOU.</span>
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          whileHover={{ 
            scale: 1.1,
            boxShadow: "0 10px 40px rgba(219, 39, 119, 0.3)"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={onEnter}
          className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-12 py-5 rounded-full text-xl md:text-2xl shadow-xl flex items-center gap-3 mx-auto group"
        >
          <span>Enter Your Birthday Surprise</span>
          <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </motion.button>
      </div>
    </div>
  );
}
