import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { birthdayData } from "../data/birthdayData";
import { launchConfetti } from "../utils/confetti";

function KeepsakeGiftIllustration() {
  return (
    <svg
      viewBox="0 0 120 120"
      width="115"
      height="115"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="roseBand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF9EBB" />
          <stop offset="50%" stopColor="#FFD166" />
          <stop offset="100%" stopColor="#FF5C91" />
        </linearGradient>
        <linearGradient id="dialGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFF0F5" />
        </linearGradient>
      </defs>
      {/* Top & Bottom Strap */}
      <rect x="44" y="8" width="32" height="28" rx="6" fill="url(#roseBand)" />
      <rect x="44" y="84" width="32" height="28" rx="6" fill="url(#roseBand)" />
      {/* Strap Accent Stripes */}
      <rect x="44" y="18" width="32" height="4" fill="rgba(255,255,255,0.45)" />
      <rect x="44" y="98" width="32" height="4" fill="rgba(255,255,255,0.45)" />
      {/* Crown */}
      <rect x="87" y="55" width="7" height="10" rx="2" fill="#E8A838" />
      {/* Watch Bezel */}
      <circle cx="60" cy="60" r="30" fill="url(#roseBand)" />
      <circle cx="60" cy="60" r="24" fill="url(#dialGlow)" stroke="#FFD6E5" strokeWidth="2" />
      {/* Hands */}
      <line x1="60" y1="60" x2="60" y2="45" stroke="#D6336C" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="60" x2="72" y2="66" stroke="#FF5C91" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="60" cy="60" r="3.5" fill="#D6336C" />
      {/* Sparkles */}
      <circle cx="22" cy="30" r="3" fill="#FF5C91" opacity="0.7" />
      <circle cx="98" cy="28" r="2.5" fill="#FFD166" opacity="0.9" />
      <circle cx="24" cy="90" r="2.5" fill="#FF80AA" opacity="0.7" />
    </svg>
  );
}

export default function GiftSurprise({ onContinue }) {
  const [unwrapped, setUnwrapped] = useState(false);

  const handleOpenGift = () => {
    if (unwrapped) return;
    setUnwrapped(true);
    launchConfetti({ particleCount: 115, spread: 95, originY: 0.5 });
  };

  return (
    <section
      className="glass-card gift-card"
      aria-label="One More Surprise Gift Box"
    >
      <div className="pill-badge">✨ EXCLUSIVE BONUS</div>

      <h1 className="gift-title">🎁 {birthdayData.giftHeading} 🎁</h1>

      <AnimatePresence mode="wait">
        {!unwrapped ? (
          <motion.div
            key="wrapped"
            className="gift-stage-area"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
          >
            <motion.button
              type="button"
              className="gift-box-btn"
              onClick={handleOpenGift}
              whileHover={{ scale: 1.07, rotate: [0, -3, 3, 0] }}
              whileTap={{ scale: 0.95 }}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              aria-label="Tap the gift box to unwrap your special gift"
            >
              <div className="gift-lid">
                <div className="gift-bow">
                  <span />
                  <span />
                </div>
              </div>
              <div className="gift-body" />
            </motion.button>

            <p style={{ marginTop: 18, fontSize: 14.5, opacity: 0.85 }}>
              Tap the gift box to unwrap your special gift! ✨
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="unwrapped"
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="gift-reveal-panel">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#FF5C91",
                }}
              >
                <Sparkles size={14} /> Special Birthday Gift <Sparkles size={14} />
              </div>

              <h2 style={{ color: "#D6336C", marginTop: 6, fontSize: 23 }}>
                {birthdayData.giftTitle}
              </h2>

              <div className="gift-illustration">
                {birthdayData.giftImage ? (
                  <img
                    src={birthdayData.giftImage}
                    alt={birthdayData.giftTitle}
                    className="gift-photo"
                  />
                ) : (
                  <KeepsakeGiftIllustration />
                )}
              </div>

              <p style={{ fontSize: 14.5, fontStyle: "italic", lineHeight: 1.5 }}>
                “{birthdayData.giftQuote}”
              </p>
            </div>

            <div className="gift-signoff">{birthdayData.giftSignOff} 🎉</div>

            <button
              type="button"
              className="primary-button"
              onClick={onContinue}
            >
              Time For The Cake 🎂
              <ArrowRight size={17} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
