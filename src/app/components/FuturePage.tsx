import { motion } from "motion/react";

export function FuturePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 px-6 py-20">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        {/* Opening line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="text-3xl md:text-5xl text-gray-700 font-light tracking-wide">
            This next chapter of your life…
          </p>
        </motion.div>

        {/* The prophecy - each line builds */}
        <div className="space-y-8 my-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <p className="text-3xl md:text-5xl text-blue-600 font-light">
              …will stretch you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 2.5 }}
          >
            <p className="text-3xl md:text-5xl text-blue-600 font-light">
              …reward you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 3.5 }}
          >
            <p className="text-3xl md:text-5xl text-blue-600 font-light">
              …change you.
            </p>
          </motion.div>
        </div>

        {/* The promise */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 5 }}
          className="pt-12"
        >
          <p className="text-2xl md:text-4xl text-gray-700 font-light tracking-wide leading-relaxed">
            And I'll be here — cheering, supporting, believing.
          </p>
        </motion.div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 6.5 }}
          className="pt-20 space-y-6"
        >
          <p className="text-3xl md:text-5xl text-gray-900 font-light tracking-wide">
            Happy Birthday.
          </p>
          <p className="text-2xl md:text-4xl text-blue-600 font-light tracking-wide">
            The world is better with you in it.
          </p>
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 8 }}
          className="pt-16"
        >
          <p className="text-xl md:text-2xl text-gray-600 font-light italic">
            — Mubzyyyyyy
          </p>
        </motion.div> 
      </div>
    </div>
  );
}
