import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

const LETTER_TEXT = `To the person who owns my heart, even from miles apart.

I know things have been a bit hectic lately, and you might be feeling a bit tired or overwhelmed, but I just want you to know how incredibly proud I am of you.

You’ve been giving your best in everything you do, and that’s one of the many reasons I love you so much.

I hope you take a moment today to breathe and remember that you’re so loved—not just by the people around you, but especially by me.

I wish I could be there to hug you right now, to relax with you, and to see your smile and hear your voice in person. Even though distance keeps us apart, my heart never leaves your side.

You’re my peace, my favorite person, and the one I always root for. I hope this message makes you feel how much I truly love and miss you.

I love you forever, my baby 💞`;

export default function LoveLetter() {
  const [displayText, setDisplayText] = useState("");
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < LETTER_TEXT.length) {
        setDisplayText((prev) => prev + LETTER_TEXT[index]);
        index++;
      } else {
        setIsFinished(true);
        clearInterval(interval);
      }
    }, 40); // Typing speed

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center min-h-screen px-4 py-20"
    >
      <div className="bg-white/90 backdrop-blur-md p-8 md:p-12 rounded-3xl card-shadow max-w-2xl w-full border border-pastel-pink relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <Heart className="w-24 h-24 text-romantic-pink fill-romantic-pink" />
        </div>
        <div className="absolute bottom-0 left-0 p-4 opacity-20">
          <Heart className="w-16 h-16 text-romantic-pink fill-romantic-pink" />
        </div>

        <h2 className="font-romantic text-4xl text-romantic-pink mb-8 text-center">My Dearest...</h2>
        
        <div className="whitespace-pre-wrap text-gray-700 leading-relaxed font-medium text-lg min-h-[400px]">
          {displayText}
          {!isFinished && <span className="inline-block w-2 h-5 bg-romantic-pink ml-1 animate-pulse" />}
        </div>

        {isFinished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12 flex flex-col items-center"
          >
            <Heart className="w-12 h-12 text-romantic-pink fill-romantic-pink mb-4 animate-bounce" />
            <p className="text-romantic-pink font-romantic text-2xl">Forever Yours</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
