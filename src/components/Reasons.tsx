import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart } from "lucide-react";

const REASONS = [
  { title: "Your Dedication", text: "You never give up, even when things get hard." },
  { title: "Your Tenderness", text: "You make me feel loved every day." },
  { title: "Your Humor", text: "You always make me laugh." },
  { title: "Your Heart", text: "You are the kindest soul I've ever known." },
];

interface ReasonsProps {
  onComplete: () => void;
}

export default function Reasons({ onComplete }: ReasonsProps) {
  const [revealed, setRevealed] = useState<number[]>([]);

  const handleReveal = (index: number) => {
    if (!revealed.includes(index)) {
      setRevealed((prev) => [...prev, index]);
    }
  };

  const allRevealed = revealed.length === REASONS.length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen px-4 py-12"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl font-romantic text-romantic-pink mb-4">Reasons Why I Love You</h2>
        <p className="text-gray-600 font-medium">Tap each heart to reveal one reason.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl w-full">
        {REASONS.map((reason, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleReveal(index)}
            className={`relative h-48 cursor-pointer group perspective-1000`}
          >
            <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${revealed.includes(index) ? "rotate-y-180" : ""}`}>
              {/* Front: Heart */}
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-3xl border-2 border-pastel-pink flex flex-col items-center justify-center backface-hidden shadow-sm">
                <Heart className="w-16 h-16 text-romantic-pink fill-pastel-pink/30 mb-2" />
                <span className="text-romantic-pink font-bold">Tap me</span>
              </div>
              {/* Back: Reason */}
              <div className="absolute inset-0 bg-romantic-pink rounded-3xl flex flex-col items-center justify-center backface-hidden rotate-y-180 shadow-md p-6 text-center">
                <h3 className="text-white font-bold text-xl mb-2">{reason.title}</h3>
                <p className="text-pink-50 text-sm leading-relaxed">{reason.text}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {allRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12"
          >
            <button
              onClick={onComplete}
              className="bg-romantic-pink text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-pink-500 transition-colors cursor-pointer"
            >
              Open your letter
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
