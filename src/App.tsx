import { useState } from "react";
import { AnimatePresence } from "motion/react";
import FloatingHearts from "./components/FloatingHearts";
import Intro from "./components/Intro";
import MemoryGame from "./components/MemoryGame";
import Reasons from "./components/Reasons";
import LoveLetter from "./components/LoveLetter";

type Page = "intro" | "game" | "reasons" | "letter";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("intro");

  return (
    <div className="min-h-screen romantic-gradient relative overflow-hidden">
      <FloatingHearts />
      
      <main className="relative z-10 w-full max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {currentPage === "intro" && (
            <Intro onStart={() => setCurrentPage("game")} />
          )}
          {currentPage === "game" && (
            <MemoryGame onComplete={() => setCurrentPage("reasons")} />
          )}
          {currentPage === "reasons" && (
            <Reasons onComplete={() => setCurrentPage("letter")} />
          )}
          {currentPage === "letter" && (
            <LoveLetter />
          )}
        </AnimatePresence>
      </main>

      {/* Optional: Footer or subtle credit */}
      <footer className="fixed bottom-4 left-0 right-0 text-center text-romantic-pink/40 text-xs pointer-events-none">
        Made with love for you ❤️
      </footer>
    </div>
  );
}
