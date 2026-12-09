import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  CalendarHeart,
  Sparkles,
  Unlock,
  CheckCircle2,
  X,
} from "lucide-react";
import { birthdayData } from "../data/birthdayData";
import { launchConfetti } from "../utils/confetti";
import { musicBox } from "../utils/musicBox";

function isCorrectBirthdayInput(rawValue) {
  const cleaned = rawValue
    .trim()
    .toLowerCase()
    .replace(/[,.-]/g, " ")
    .replace(/\s+/g, " ");

  const targetCleaned = String(birthdayData.password)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  if (cleaned === targetCleaned) return true;

  const acceptedVariants = new Set([
    "9 december",
    "09 december",
    "9th december",
    "december 9",
    "december 09",
    "december 9th",
    "9 dec",
    "09 dec",
    "dec 9",
  ]);

  return acceptedVariants.has(cleaned);
}

export default function BirthdayLock({ onUnlock }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [unlockedSuccess, setUnlockedSuccess] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const unlockTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (unlockTimerRef.current) {
        clearTimeout(unlockTimerRef.current);
      }
    };
  }, []);

  const triggerUnlock = () => {
    if (unlockedSuccess) return;
    setError("");
    setUnlockedSuccess(true);
    launchConfetti({ particleCount: 95, originY: 0.5 });
    musicBox.start();

    unlockTimerRef.current = window.setTimeout(() => {
      onUnlock();
    }, 650);
  };

  const handleChange = (e) => {
    const nextValue = e.target.value;
    setValue(nextValue);
    setError("");

    if (isCorrectBirthdayInput(nextValue)) {
      triggerUnlock();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isCorrectBirthdayInput(value)) {
      triggerUnlock();
      return;
    }

    setError("That doesn't match her birthday yet — try e.g. 9 December!");
    setShakeKey((prev) => prev + 1);
  };

  const handleClear = () => {
    setValue("");
    setError("");
  };

  return (
    <section
      className="glass-card lock-card lock-text-card"
      aria-label="Birthday Password Lock"
    >
      <div className="pill-badge">{birthdayData.senderBadge}</div>

      <motion.div
        className="lock-icon-wrap"
        animate={
          unlockedSuccess
            ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }
            : { rotate: [0, -5, 5, 0] }
        }
        transition={{
          duration: unlockedSuccess ? 0.5 : 3.5,
          repeat: unlockedSuccess ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        {unlockedSuccess ? <CheckCircle2 size={28} /> : <CalendarHeart size={27} />}
      </motion.div>

      <h1 className="lock-title">BIRTHDAY SURPRISE</h1>
      <p className="lock-subtitle">
        Type her special date of birth below to unlock her birthday celebration.
      </p>

      <button
        type="button"
        className="lock-hint-pill"
        onClick={() => setShowHint((prev) => !prev)}
      >
        {showHint ? `Hint: ${birthdayData.password}` : "Need a hint? ✨"}
      </button>

      <form onSubmit={handleSubmit} className="dob-form" noValidate>
        <motion.div
          key={shakeKey}
          className={`dob-input-wrap ${error ? "error" : ""} ${
            unlockedSuccess ? "success" : ""
          }`}
          animate={
            error ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }
          }
          transition={{ duration: 0.42 }}
        >
          <input
            type="text"
            className="dob-input"
            value={value}
            onChange={handleChange}
            placeholder="Type date of birth (e.g. 9 December)"
            aria-label="Enter her date of birth to unlock"
            autoComplete="off"
            autoFocus
            disabled={unlockedSuccess}
          />

          {value && !unlockedSuccess && (
            <button
              type="button"
              className="dob-clear-btn"
              onClick={handleClear}
              aria-label="Clear input"
            >
              <X size={16} />
            </button>
          )}
        </motion.div>

        <div
          className={`lock-error-msg ${unlockedSuccess ? "success" : ""}`}
          role="status"
          aria-live="polite"
        >
          {unlockedSuccess
            ? "✨ Birthday matched! Opening your surprise..."
            : error}
        </div>

        <button
          type="submit"
          className="primary-button dob-submit-btn"
          disabled={unlockedSuccess}
        >
          <Unlock size={17} />
          {unlockedSuccess ? "Unlocking..." : "Unlock Celebration"}
          <Sparkles size={16} />
        </button>
      </form>
    </section>
  );
}
