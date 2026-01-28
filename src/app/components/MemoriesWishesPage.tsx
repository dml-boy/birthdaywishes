import { motion } from "motion/react";
import { Heart, Star, Sparkles, Gift } from "lucide-react";

export function MemoriesWishesPage() {
  const wishes = [
    {
      icon: Heart,
      wish: "May you find love and happiness in every moment",
      color: "text-pink-500"
    },
    {
      icon: Star,
      wish: "May all your dreams come true this year",
      color: "text-yellow-500"
    },
    {
      icon: Sparkles,
      wish: "May success follow you in everything you do",
      color: "text-purple-500"
    },
    {
      icon: Gift,
      wish: "May this year bring you endless joy and beautiful surprises",
      color: "text-blue-500"
    }
  ];

  const memories = [
    "That day we laughed until midnight and couldn't stop... 😄",
    "All our inside jokes that no one else understands 🤫",
    "Every adventure we've shared, big or small 🌟",
    "The moments you've been there for me when I needed you most 💗",
    "Every silly photo, every late-night talk, every memory we've made 📸"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-purple-100 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl mb-4">
            To Many More Beautiful Memories
            <span className="inline-block ml-3">🌟</span>
          </h1>
        </motion.div>

        {/* Birthday Wishes Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/70 backdrop-blur-sm rounded-3xl p-10 shadow-xl mb-12"
        >
          <h2 className="text-4xl text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">
            My Birthday Wishes for You 🎂
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {wishes.map((wish, index) => {
              const Icon = wish.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4 bg-gradient-to-br from-white to-pink-50 p-6 rounded-2xl shadow-md"
                >
                  <Icon className={`w-8 h-8 ${wish.color} flex-shrink-0 mt-1`} />
                  <p className="text-lg text-gray-700">{wish.wish}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Memories Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-3xl p-10 shadow-xl mb-12"
        >
          <h2 className="text-4xl text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            Our Beautiful Memories 📸
          </h2>
          <div className="space-y-4">
            {memories.map((memory, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="bg-white/80 p-5 rounded-2xl shadow-md"
              >
                <p className="text-xl text-gray-700">{memory}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-3xl p-12 shadow-2xl text-center text-white"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-7xl mb-6"
          >
            💖
          </motion.div>
          <p className="text-3xl md:text-4xl mb-8 leading-relaxed">
            "No matter where life takes us, 
            <br />
            you'll always be my best friend."
          </p>
          <div className="inline-block bg-white/20 backdrop-blur-sm px-10 py-5 rounded-full">
            <p className="text-2xl">
              I'm Always Here for You 💖
            </p>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="text-xl mt-8 italic"
          >
            With all my love,
            <br />
            <span className="text-2xl">Your Best Friend</span> 🌸
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
