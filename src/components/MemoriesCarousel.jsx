import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Play,
  Pause,
  ZoomIn,
  X,
  ArrowRight,
} from "lucide-react";
import { birthdayData } from "../data/birthdayData";

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 70 : -70,
    scale: 0.96,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -70 : 70,
    scale: 0.96,
  }),
};

export default function MemoriesCarousel({ onBack, onContinue }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightbox, setLightbox] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef(null);

  const memories = birthdayData.memories;
  const current = memories[index];

  const previous = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + memories.length) % memories.length);
  }, [memories.length]);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % memories.length);
  }, [memories.length]);

  const goToSlide = (targetIndex) => {
    setDirection(targetIndex >= index ? 1 : -1);
    setIndex(targetIndex);
  };

  useEffect(() => {
    if (!isAutoPlaying || lightbox) return undefined;
    const timer = window.setInterval(() => {
      next();
    }, 4500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, lightbox, next]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        previous();
      } else if (e.key === "ArrowRight") {
        next();
      } else if (e.key === "Escape" && lightbox) {
        setLightbox(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previous, next, lightbox]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) next();
      else previous();
    }
    touchStartX.current = null;
  };

  return (
    <section className="memory-section" aria-label="Beautiful Memories Carousel">
      <div className="memory-topbar">
        <button type="button" className="back-button" onClick={onBack}>
          <ArrowLeft size={17} /> Back
        </button>

        <button
          type="button"
          className="slideshow-btn"
          onClick={() => setIsAutoPlaying((prev) => !prev)}
          aria-pressed={isAutoPlaying}
        >
          {isAutoPlaying ? <Pause size={15} /> : <Play size={15} />}
          {isAutoPlaying ? "Pause Slideshow" : "Play Slideshow"}
        </button>
      </div>

      <div className="section-heading">
        <span>✿ PRECIOUS FAMILY MEMORIES ✿</span>
        <h1>Moments With The Kids</h1>
        <p>Every smile, every hug, and every memory together. Tap any photo to zoom.</p>
      </div>

      <div
        className="carousel"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          className="carousel-arrow"
          onClick={previous}
          aria-label="Previous memory"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="carousel-window">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: "easeInOut" }}
              className="memory-slide"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) next();
                else if (info.offset.x > 50) previous();
              }}
            >
              <div
                className="memory-image-wrap"
                onClick={() => setLightbox(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightbox(true);
                  }
                }}
                aria-label={`View ${current.caption} in fullscreen`}
              >
                <img src={current.image} alt={current.caption} />
                <span className="zoom-badge">
                  <ZoomIn size={13} /> Zoom
                </span>
              </div>

              <h3>{current.caption}</h3>
              {current.date && <p className="memory-date">{current.date}</p>}
              {current.note && <p className="memory-note">{current.note}</p>}
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          className="carousel-arrow"
          onClick={next}
          aria-label="Next memory"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="carousel-pagination" role="tablist" aria-label="Memory slides">
        {memories.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={i === index ? "dot active" : "dot"}
            onClick={() => goToSlide(i)}
            aria-label={`Go to ${item.caption}`}
          />
        ))}
      </div>

      <div className="carousel-thumbnails" aria-label="Memory thumbnails">
        {memories.map((item, i) => (
          <button
            key={`thumb-${item.id}`}
            type="button"
            className={`thumb-btn ${i === index ? "active" : ""}`}
            onClick={() => goToSlide(i)}
            aria-label={`Select ${item.caption}`}
          >
            <img src={item.image} alt={item.caption} />
          </button>
        ))}
      </div>

      <p className="image-counter">
        {index + 1} / {memories.length}
      </p>

      <div className="carousel-actions">
        <button type="button" className="secondary-button" onClick={next}>
          Next Memory ✨
        </button>

        {onContinue && (
          <button type="button" className="primary-button" onClick={onContinue}>
            Unlock Secret Voucher
            <ArrowRight size={17} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightbox(false)}
              aria-label="Close fullscreen view"
            >
              <X size={24} />
            </button>

            <div
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="carousel-arrow"
                onClick={previous}
                aria-label="Previous memory"
              >
                <ChevronLeft size={20} />
              </button>

              <motion.img
                key={`lb-${current.id}`}
                src={current.image}
                alt={current.caption}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
              />

              <button
                type="button"
                className="carousel-arrow"
                onClick={next}
                aria-label="Next memory"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div
              className="lightbox-caption"
              onClick={(e) => e.stopPropagation()}
            >
              <h4>{current.caption}</h4>
              {current.date && <p>{current.date}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
