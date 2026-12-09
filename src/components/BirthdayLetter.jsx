import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, MailOpen, RotateCcw, ArrowRight } from "lucide-react";
import { birthdayData } from "../data/birthdayData";

export default function BirthdayLetter({ onContinue }) {
  const [opened, setOpened] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const fullText = birthdayData.letter;
  const isFinished = charCount >= fullText.length;

  useEffect(() => {
    if (!opened || isFinished) return undefined;
    const timer = window.setTimeout(() => {
      setCharCount((prev) => prev + 1);
    }, 22);
    return () => clearTimeout(timer);
  }, [opened, charCount, isFinished]);

  const handleReplay = () => {
    setCharCount(0);
  };

  return (
    <section
      className="glass-card letter-card"
      aria-label="A Letter Written In Time"
    >
      <div className="pill-badge">💌 Heartfelt Message</div>
      <h1 className="letter-title">A LETTER WRITTEN IN TIME</h1>

      {!opened ? (
        <motion.div
          className="envelope-box"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="envelope-graphic"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="wax-seal">
              <Heart size={16} fill="#FFFFFF" />
            </div>
          </motion.div>

          <p style={{ marginBottom: 20, fontSize: 15, opacity: 0.88 }}>
            A sealed birthday letter has arrived for you...
          </p>

          <button
            type="button"
            className="primary-button"
            onClick={() => setOpened(true)}
          >
            <MailOpen size={17} /> Open Letter 💌
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="letter-paper">
            <p className="letter-text">
              {fullText.slice(0, charCount)}
              {!isFinished && <span className="typing-cursor" />}
            </p>
          </div>

          <div className="letter-footer-actions">
            {!isFinished ? (
              <button
                type="button"
                className="secondary-button"
                onClick={() => setCharCount(fullText.length)}
              >
                Show Full Letter
              </button>
            ) : (
              <button
                type="button"
                className="secondary-button"
                onClick={handleReplay}
              >
                <RotateCcw size={14} /> Replay Typing
              </button>
            )}

            <button
              type="button"
              className="primary-button"
              onClick={onContinue}
            >
              One More Surprise 🎁
              <ArrowRight size={17} />
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
}
