
import React from "react";
import { PresencePage } from "./components/PresencePage";
import { ImpactPage } from "./components/ImpactPage";
import { FuturePage } from "./components/FuturePage";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AnimatePresence mode="wait">
        {currentPage === 0 && (
          <motion.div
            key="presence"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <PresencePage onNext={nextPage} />
          </motion.div>
        )}

        {currentPage === 1 && (
          <motion.div
            key="impact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <ImpactPage onNext={nextPage} />
          </motion.div>
        )}

        {currentPage === 2 && (
          <motion.div
            key="future"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <FuturePage />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}