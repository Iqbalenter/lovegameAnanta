import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Flower, Star, Moon, Sun, Cloud, Music, Coffee } from "lucide-react";
import confetti from "canvas-confetti";

const ICONS = [Heart, Flower, Star, Moon, Sun, Cloud, Music, Coffee];
const CARDS = [...ICONS, ...ICONS].map((Icon, index) => ({
  id: index,
  Icon,
  isFlipped: false,
  isMatched: false,
}));

interface MemoryGameProps {
  onComplete: () => void;
}

export default function MemoryGame({ onComplete }: MemoryGameProps) {
  const [cards, setCards] = useState(() => [...CARDS].sort(() => Math.random() - 0.5));
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [first, second] = flippedCards;
      setMoves((m) => m + 1);

      if (cards[first].Icon === cards[second].Icon) {
        setCards((prev) =>
          prev.map((card, i) =>
            i === first || i === second ? { ...card, isMatched: true } : card
          )
        );
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  }, [flippedCards, cards]);

  useEffect(() => {
    if (cards.every((card) => card.isMatched)) {
      setIsWon(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#f06292", "#fce4ec", "#f3e5f5"],
      });
    }
  }, [cards]);

  const handleCardClick = (index: number) => {
    if (flippedCards.length === 2 || cards[index].isMatched || flippedCards.includes(index)) return;
    setFlippedCards((prev) => [...prev, index]);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen px-4 py-12"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-romantic-pink mb-2">Let's play a little game before your surprise</h2>
        <p className="text-gray-600">Tap two cards to find the matching pairs!</p>
        <div className="mt-4 bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full inline-block border border-pastel-pink">
          <span className="font-bold text-romantic-pink">Moves: {moves}</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 max-w-md w-full">
        {cards.map((card, index) => {
          const isFlipped = flippedCards.includes(index) || card.isMatched;
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCardClick(index)}
              className="aspect-square cursor-pointer perspective-1000"
            >
              <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? "rotate-y-180" : ""}`}>
                {/* Front */}
                <div className="absolute inset-0 bg-white rounded-xl border-2 border-pastel-pink flex items-center justify-center backface-hidden shadow-sm">
                  <Heart className="text-pastel-pink w-8 h-8 fill-pastel-pink" />
                </div>
                {/* Back */}
                <div className="absolute inset-0 bg-romantic-pink rounded-xl flex items-center justify-center backface-hidden rotate-y-180 shadow-md">
                  <card.Icon className="text-white w-8 h-8" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {isWon && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4"
          >
            <div className="bg-white p-8 rounded-3xl text-center shadow-2xl max-w-sm w-full border-2 border-romantic-pink">
              <h3 className="text-3xl font-romantic text-romantic-pink mb-4">Yay! You found all the pairs</h3>
              <p className="text-gray-600 mb-6">You're so good at this! Ready for the next surprise?</p>
              <button
                onClick={onComplete}
                className="bg-romantic-pink text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-pink-500 transition-colors cursor-pointer w-full"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
