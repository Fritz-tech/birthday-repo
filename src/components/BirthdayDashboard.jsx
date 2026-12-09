import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Mail, Sparkles, ArrowRight } from "lucide-react";
import { birthdayData } from "../data/birthdayData";

const CARD_ICONS = {
  camera: Camera,
  mail: Mail,
  sparkles: Sparkles,
};

export default function BirthdayDashboard({ onNavigate }) {
  const [flippedCard, setFlippedCard] = useState(null);

  return (
    <section
      className="glass-card dashboard-card"
      aria-label="Happy Birthday Dashboard"
    >
      <div className="pill-badge">✨ {birthdayData.celebrationBadge}</div>

      <motion.h1
        className="dashboard-title"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        🎉 {birthdayData.greeting}
        <span>{birthdayData.name.toUpperCase()}! 💫</span>
      </motion.h1>

      <p className="dashboard-quote">“{birthdayData.subtitle}”</p>

      <div className="dashboard-cards-grid">
        {birthdayData.dashboardCards.map((card, index) => {
          const IconComponent = CARD_ICONS[card.icon] || Sparkles;
          const isFlipped = flippedCard === card.id;

          return (
            <motion.button
              key={card.id}
              type="button"
              className={`dash-flip-card ${isFlipped ? "flipped" : ""}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 * index }}
              onClick={() => onNavigate(card.stage)}
              onMouseEnter={() => setFlippedCard(card.id)}
              onMouseLeave={() => setFlippedCard(null)}
              aria-label={`${card.title} - ${card.actionLabel}`}
            >
              <div className="dash-flip-inner">
                <div className="dash-face dash-face-front">
                  <div className="dash-icon-circle">
                    <IconComponent size={24} />
                  </div>
                  <span className="dash-card-badge">{card.badge}</span>
                  <h3>{card.title}</h3>
                  <span className="dash-hover-hint">(Hover or Tap to Open)</span>
                </div>

                <div className="dash-face dash-face-back">
                  <span className="dash-card-badge">{card.title}</span>
                  <p>{card.previewText}</p>
                  <span className="dash-action-pill">{card.actionLabel}</span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <button
        type="button"
        className="primary-button"
        onClick={() => onNavigate("memories")}
      >
        Explore Photo Memories
        <ArrowRight size={17} />
      </button>
    </section>
  );
}
