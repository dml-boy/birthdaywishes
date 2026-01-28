import { motion } from "motion/react";
import { Heart, Sparkles, Sun, Smile } from "lucide-react";

interface AppreciationPageProps {
  onNext: () => void;
}

export function AppreciationPage({ onNext }: AppreciationPageProps) {
  const qualities = [
    {
      icon: Heart,
      title: "Your Kindness",
      message: "You have the biggest heart I know. The way you care for everyone around you, how you always know when something's wrong, and how you're always there to listen – it means the world to me.",
      color: "from-pink-500 to-rose-500",
      iconColor: "text-pink-500",
      bgColor: "bg-pink-50"
    },
    {
      icon: Sparkles,
      title: "Your Strength",
      message: "You inspire me every single day. The way you handle challenges with grace, how you never give up, and how you lift others up even when you're going through your own struggles – you're incredible.",
      color: "from-purple-500 to-violet-500",
      iconColor: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      icon: Sun,
      title: "Your Light",
      message: "You brighten every room you walk into. Your positive energy is contagious, and you make even the ordinary days feel special. Life is so much more colorful with you in it.",
      color: "from-yellow-500 to-orange-500",
      iconColor: "text-yellow-500",
      bgColor: "bg-yellow-50"
    },
    {
      icon: Smile,
      title: "Your Smile",
      message: "Your smile can light up the darkest days. When you laugh, the whole world feels better. Thank you for bringing so much joy and happiness into my life.",
      color: "from-blue-500 to-cyan-500",
      iconColor: "text-blue-500",
      bgColor: "bg-blue-50"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-rose-100 py-20 px-6 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl mb-4">
            Why You're So Special to Me 
            <span className="inline-block ml-3">💐</span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-700">
            Here's what makes you absolutely amazing...
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {qualities.map((quality, index) => {
            const Icon = quality.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.03 }}
                className={`${quality.bgColor} rounded-3xl p-8 shadow-lg border-2 border-white/50 backdrop-blur-sm relative overflow-hidden`}
              >
                {/* Animated hearts */}
                <motion.div
                  className="absolute top-4 right-4 opacity-20"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart className={`w-12 h-12 ${quality.iconColor} fill-current`} />
                </motion.div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`bg-gradient-to-br ${quality.color} p-3 rounded-2xl`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl">{quality.title}</h2>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {quality.message}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center bg-white/60 backdrop-blur-sm rounded-3xl p-10 shadow-xl max-w-3xl mx-auto"
        >
          <p className="text-2xl md:text-3xl text-gray-800 italic mb-6 leading-relaxed">
            "You're not just my best friend – you're family. 
            You've made my life so much better just by being in it."
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full text-xl shadow-lg"
          >
            Continue 💕
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
