import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare } from 'lucide-react';

const MESSAGES = [
  "Simplicity is the ultimate sophistication.",
  "Fewer font sizes = cleaner looking documents.",
  "U R doing a great job 👍",
  "Perhaps you need more coffee.",
  "Drink some water—you're probably dehydrated.",
  "It never hurts to ditch the screen for 5 minutes and go stand outside.",
  "I love you.",
  "U R the best print designer since whoever made the Gutenberg Bible.",
  "I wonder how loud you could make the kitchen speaker before someone notices.",
  "Have you tried taking the cartridge out and blowing on it?",
  "Tough time never last. Only tough people last.",
  "Make logo bigger",
  "Trust your gut!",
  "Have you tried threatening the file?",
  "Have you tried beating the file up?",
  "U r fired. Sorry—I meant 'This is fire!' Good work 🤩",
  "Stefan Sagmeister did not carve words into his body for this. 😖",
  "If your first idea was your best idea...no it wasn't.",
  "Make logo bigger plz",
  "Graphic Design is My Passion",
  "That snack bowl is looking mighty fine right about now.",
];

const BearIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-[#00a9ce]">
    <circle cx="7" cy="7" r="2.5" />
    <circle cx="17" cy="7" r="2.5" />
    <circle cx="12" cy="14" r="7" />
    <circle cx="9" cy="12" r="1.2" fill="white" />
    <circle cx="15" cy="12" r="1.2" fill="white" />
    <circle cx="12" cy="14.5" r="1" fill="white" />
    <path d="M10 17.5c1 1 3 1 4 0" stroke="white" strokeWidth="1" fill="none" />
  </svg>
);

const BOT_IMAGE_URL = "https://previews.dropbox.com/p/thumb/AC8wbpqQMcoHaJpDuWSoY56Ijsc6TMDUPyGI8xpoKFMOFXVakMciPl8ciz5QiGlDMt_Nh-IbHlUe1FR-Wv1M2h-98hvjLnkELjdeHZfnBRDjyJxnHa7hgSVuwyJdVsxrg-jbtydaKUQh5YzDCFgypfeh5VF10P-sRXFsSZttN2XNJNmMgwuIrE1uAsFuV0nUMaV9eb4knCqP4sJkmZfKhUNIuhQotG7R6yd-iGJhTnkLOPzzZLKoYReBjbulQzxejl5rGNIHarLcU_QDILP6cLP3alSmxjppIWSqevIoFHwe_KebwLPjEozrlzdGrRtxlCjNujqLZ0yjRK9BXs2rYz2V/p.jpeg?is_prewarmed=true";

const Casselbot: React.FC = () => {
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    let nextMessage = "";
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount === 1) {
      nextMessage = "Hi! I'm CasselBot. I am preloaded with 500 years of design wisdom. Click me for advice or encouragement.";
    } else if (newCount === 2) {
      nextMessage = "Make the logo bigger";
    } else {
      const remainingMessages = MESSAGES.filter(m => m !== "Make the logo bigger");
      const randomIdx = Math.floor(Math.random() * remainingMessages.length);
      nextMessage = remainingMessages[randomIdx];
    }

    setCurrentMessage(nextMessage);
    
    // Auto hide message after 5 seconds
    setTimeout(() => {
      setCurrentMessage((prev) => prev === nextMessage ? null : prev);
    }, 5000);
  };

  return (
    <motion.div 
      className="fixed bottom-8 right-8 z-50 flex items-center flex-col gap-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      animate={{ y: isHovered ? -5 : 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <AnimatePresence>
        {currentMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -10 }}
            className={`absolute bottom-24 right-0 bg-white border border-gray-100 shadow-2xl p-4 rounded-2xl rounded-br-none w-64 text-sm font-semibold text-gray-800 z-[60] ${
              currentMessage === "Graphic Design is My Passion" ? "font-['Comic_Sans_MS',_'Comic_Sans',_cursive] italic text-pink-500" : ""
            }`}
          >
            {currentMessage}
            <div className="absolute bottom-0 right-0 translate-y-full w-4 h-4 overflow-hidden">
               <div className="absolute top-0 right-0 w-4 h-4 bg-white border border-gray-100 transform origin-top-right rotate-45 -translate-x-1/2 -translate-y-1/2" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-16 h-16 bg-white rounded-full flex items-center justify-center border border-gray-100 outline-none group overflow-hidden transition-shadow duration-300 ${isHovered ? 'shadow-2xl' : 'shadow-lg'}`}
      >
        {BOT_IMAGE_URL ? (
          <img src={BOT_IMAGE_URL} alt="Casselbot" className="w-full h-full object-cover" />
        ) : (
          <BearIcon />
        )}
      </motion.button>
      
      <div className="h-4 flex items-center justify-center">
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent"
            >
              CASSELBOT
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Casselbot;
