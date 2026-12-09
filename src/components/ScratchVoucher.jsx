import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Sparkles, ArrowRight } from "lucide-react";
import { birthdayData } from "../data/birthdayData";
import { launchConfetti } from "../utils/confetti";

const REVEAL_THRESHOLD = 0.45;

export default function ScratchVoucher({ onContinue }) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const revealedRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [showProhibitedModal, setShowProhibitedModal] = useState(false);

  const drawOverlay = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const width = canvas.width;
    const height = canvas.height;

    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, width, height);

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#FF85B3");
    grad.addColorStop(0.5, "#FF5C91");
    grad.addColorStop(1, "#E03E78");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Decorative sparkle dots
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    for (let i = 0; i < 36; i++) {
      const sx = ((i * 53) % (width - 20)) + 10;
      const sy = ((i * 37) % (height - 20)) + 10;
      const sr = (i % 3) + 1.5;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 17px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("★ SCRATCH FOR YOUR REWARD ★", width / 2, height / 2);

    revealedRef.current = false;
    setRevealed(false);
    setProgress(0);
  }, []);

  useEffect(() => {
    drawOverlay();
  }, [drawOverlay]);

  const calculateProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);

    let cleared = 0;
    const stride = 16; // sample every 4th pixel for crisp speed
    let sampled = 0;
    for (let i = 3; i < data.length; i += stride) {
      sampled++;
      if (data[i] < 128) cleared++;
    }

    const ratio = sampled > 0 ? cleared / sampled : 0;
    setProgress(Math.min(100, Math.round(ratio * 100)));

    if (ratio >= REVEAL_THRESHOLD && !revealedRef.current) {
      revealedRef.current = true;
      setRevealed(true);
      setProgress(100);
      launchConfetti({ particleCount: 95, originY: 0.5 });
    }
  }, []);

  const getCoords = (clientX, clientY) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const point = getCoords(clientX, clientY);

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 34;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    } else {
      ctx.moveTo(point.x, point.y);
    }
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    lastPointRef.current = point;
  };

  const startScratch = (clientX, clientY) => {
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(clientX, clientY);
  };

  const moveScratch = (clientX, clientY) => {
    if (!isDrawingRef.current) return;
    scratchAt(clientX, clientY);
  };

  const endScratch = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    calculateProgress();
  };

  return (
    <section
      className="glass-card voucher-card"
      aria-label="The Secret Scratch Voucher"
    >
      <div className="pill-badge">⚠️ {birthdayData.voucherBadge}</div>

      <h1 className="voucher-title">THE SECRET SCRATCH VOUCHER</h1>
      <p className="voucher-subtitle">
        Scratch off the pink seal to unlock your surprise birthday reward!
      </p>

      <div className="scratch-wrapper">
        <motion.div
          className="scratch-underlay"
          animate={revealed ? { scale: [1, 1.03, 1] } : {}}
          transition={{ duration: 0.45 }}
        >
          <div className="scratch-underlay-inner">
            <Sparkles size={22} color="#FF5C91" style={{ marginBottom: 6 }} />
            <h3>{birthdayData.voucher}</h3>
            <p>{birthdayData.voucherSubtext}</p>
          </div>
        </motion.div>

        <canvas
          ref={canvasRef}
          width={390}
          height={196}
          className={`scratch-canvas ${revealed ? "revealed" : ""}`}
          onMouseDown={(e) => startScratch(e.clientX, e.clientY)}
          onMouseMove={(e) => moveScratch(e.clientX, e.clientY)}
          onMouseUp={endScratch}
          onMouseLeave={endScratch}
          onTouchStart={(e) => {
            const touch = e.touches[0];
            if (touch) startScratch(touch.clientX, touch.clientY);
          }}
          onTouchMove={(e) => {
            const touch = e.touches[0];
            if (touch) moveScratch(touch.clientX, touch.clientY);
          }}
          onTouchEnd={endScratch}
          aria-label="Scratchable pink voucher surface"
        />
      </div>

      <div className="scratch-meta">
        <span>
          {revealed
            ? "✨ Voucher Revealed!"
            : `Scratched: ${progress}% (45% to unlock)`}
        </span>

        <button
          type="button"
          className="scratch-reset-link"
          onClick={drawOverlay}
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>

      <div className="voucher-actions">
        {!revealed && (
          <button
            type="button"
            className="secondary-button"
            onClick={() => setShowProhibitedModal(true)}
          >
            I Don&apos;t Want To Give 🙅
          </button>
        )}

        <button
          type="button"
          className="primary-button"
          onClick={onContinue}
        >
          {revealed ? "Accept Fate & Continue ✨" : "Continue to Letter"}
          <ArrowRight size={17} />
        </button>
      </div>

      <AnimatePresence>
        {showProhibitedModal && (
          <motion.div
            className="prohibited-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowProhibitedModal(false)}
          >
            <motion.div
              className="prohibited-modal"
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Action Prohibited"
            >
              <div style={{ fontSize: 38, marginBottom: 8 }}>😠 🐱</div>
              <h2 style={{ color: "#D6336C", marginBottom: 8 }}>
                ACTION PROHIBITED!
              </h2>
              <p style={{ fontSize: 14 }}>
                Nice try, but system error 404: &ldquo;NO&rdquo; option not
                found!
              </p>

              <div className="prohibited-terms">
                <strong>Terms &amp; Conditions:</strong>
                <br />
                No refunds, no returns, and strictly no excuses accepted under
                Birthday Laws! 📜🚫
              </div>

              <button
                type="button"
                className="primary-button"
                onClick={() => setShowProhibitedModal(false)}
              >
                Go Back 🥺
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
