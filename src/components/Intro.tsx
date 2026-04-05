import { motion } from "motion/react";
import { Heart } from "lucide-react";

interface IntroProps {
  onStart: () => void;
}

export default function Intro({ onStart }: IntroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen px-4"
    >
      <div className="bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-3xl card-shadow text-center max-w-md w-full border border-pastel-pink">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block mb-6"
        >
          <Heart className="w-16 h-16 text-romantic-pink fill-romantic-pink" />
        </motion.div>
        
        <h1 className="font-romantic text-5xl text-romantic-pink mb-4">Hi my love</h1>
        <p className="text-xl text-gray-700 mb-2 font-medium">I made this just for you!</p>
        <p className="text-gray-500 mb-8 italic">Play a little game to unlock your surprises</p>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="bg-romantic-pink text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-pink-500 transition-colors cursor-pointer"
        >
          Start Game
        </motion.button>
      </div>
    </motion.div>
  );
}
