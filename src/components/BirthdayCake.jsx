import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Flame, Sparkles } from "lucide-react";
import { birthdayData } from "../data/birthdayData";
import { launchConfetti } from "../utils/confetti";

const BALLOON_COLORS = [
  "#FF5C91",
  "#FF80AA",
  "#FFD166",
  "#A0C4FF",
  "#FF99C8",
  "#F48FB1",
];

function FloatingBalloons() {
  const balloons = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${4 + ((i * 7.1) % 90)}%`,
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        delay: (i % 5) * 0.25,
        duration: 5.2 + (i % 4) * 0.9,
      })),
    []
  );

  return (
    <div className="balloons-layer" aria-hidden="true">
      {balloons.map((b) => (
        <motion.div
          key={b.id}
          className="floating-balloon"
          style={{ left: b.left }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: "-125vh",
            x: [0, 14, -14, 8, 0],
            opacity: [0, 1, 1, 0.85, 0],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            ease: "easeOut",
          }}
        >
          <div
            className="balloon-body"
            style={{ backgroundColor: b.color }}
          />
          <div className="balloon-string" />
        </motion.div>
      ))}
    </div>
  );
}

export default function BirthdayCake({ onRestart }) {
  const [litCandles, setLitCandles] = useState([true, true, true]);
  const [wishGranted, setWishGranted] = useState(false);

  const anyLit = litCandles.some(Boolean);

  const celebrateWish = () => {
    setWishGranted(true);
    launchConfetti({ particleCount: 130, spread: 105, originY: 0.45 });
  };

  const toggleCandle = (idx) => {
    setLitCandles((prev) => {
      const next = [...prev];
      next[idx] = false;
      if (next.every((lit) => !lit)) {
        celebrateWish();
      }
      return next;
    });
  };

  const blowOutAll = () => {
    setLitCandles([false, false, false]);
    celebrateWish();
  };

  const relightAll = () => {
    setLitCandles([true, true, true]);
    setWishGranted(false);
  };

  return (
    <section
      className="glass-card cake-card"
      aria-label="Final Birthday Celebration"
    >
      {wishGranted && <FloatingBalloons />}

      <div className="pill-badge">🎂 CELEBRATION TIME</div>

      <h1 className="cake-title">
        {birthdayData.greeting} {birthdayData.name.toUpperCase()}! 🎂
      </h1>

      <p className="cake-subtitle">
        {anyLit
          ? "Close your eyes, make a wish, and tap a candle (or the button below) to blow them out... ✨"
          : "All candles blown out — your birthday wish is on its way! 💖"}
      </p>

      <div className="cake-stage">
        <div className="candles-row">
          {litCandles.map((isLit, idx) => (
            <button
              key={idx}
              type="button"
              className="candle-btn"
              onClick={() => toggleCandle(idx)}
              aria-label={
                isLit
                  ? `Blow out candle ${idx + 1}`
                  : `Candle ${idx + 1} blown out`
              }
            >
              {isLit ? (
                <motion.div
                  className="flame"
                  animate={{
                    scale: [1, 1.12, 0.96, 1.08, 1],
                    rotate: [-3, 3, -2, 2, 0],
                  }}
                  transition={{
                    duration: 0.9 + idx * 0.15,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ) : (
                <motion.div
                  className="smoke-puff"
                  initial={{ opacity: 0.8, y: 0, scale: 0.6 }}
                  animate={{ opacity: 0, y: -26, scale: 1.8 }}
                  transition={{ duration: 1 }}
                />
              )}
              <div className="wick" />
              <div className="candle-stick" />
            </button>
          ))}
        </div>

        <motion.div
          className="cake-top-tier"
          initial={{ scaleY: 0.8, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.45 }}
        />
        <motion.div
          className="cake-bottom-tier"
          initial={{ scaleY: 0.8, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        />
        <div className="cake-platter" />
      </div>

      {wishGranted && (
        <motion.div
          className="cake-wish-banner"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <h3>✨ Wish Granted! 🫶💖</h3>
          <p>{birthdayData.finalMessage}</p>
        </motion.div>
      )}

      <div className="carousel-actions" style={{ marginTop: 14 }}>
        {anyLit ? (
          <button
            type="button"
            className="primary-button"
            onClick={blowOutAll}
          >
            <Sparkles size={17} /> Blow Out Candles 🕯️
          </button>
        ) : (
          <button
            type="button"
            className="secondary-button"
            onClick={relightAll}
          >
            <Flame size={16} /> Relight Candles
          </button>
        )}

        <button
          type="button"
          className={anyLit ? "secondary-button" : "primary-button"}
          onClick={onRestart}
        >
          <RotateCcw size={16} /> Restart Experience
        </button>
      </div>
    </section>
  );
}
