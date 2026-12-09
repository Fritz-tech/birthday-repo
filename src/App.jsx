import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music, VolumeX, SkipForward } from "lucide-react";
import BirthdayLock from "./components/BirthdayLock";
import BirthdayDashboard from "./components/BirthdayDashboard";
import MemoriesCarousel from "./components/MemoriesCarousel";
import ScratchVoucher from "./components/ScratchVoucher";
import BirthdayLetter from "./components/BirthdayLetter";
import GiftSurprise from "./components/GiftSurprise";
import BirthdayCake from "./components/BirthdayCake";
import FloatingDecorations from "./components/FloatingDecorations";
import { musicBox } from "./utils/musicBox";
import "./index.css";

export default function App() {
  const [stage, setStage] = useState("lock");
  const [audioState, setAudioState] = useState(() => musicBox.getState());

  useEffect(() => {
    return musicBox.subscribe(setAudioState);
  }, []);

  const nextStage = (next) => setStage(next);

  const stages = {
    lock: <BirthdayLock onUnlock={() => nextStage("dashboard")} />,
    dashboard: <BirthdayDashboard onNavigate={nextStage} />,
    memories: (
      <MemoriesCarousel
        onBack={() => nextStage("dashboard")}
        onContinue={() => nextStage("voucher")}
      />
    ),
    voucher: <ScratchVoucher onContinue={() => nextStage("letter")} />,
    letter: <BirthdayLetter onContinue={() => nextStage("gift")} />,
    gift: <GiftSurprise onContinue={() => nextStage("cake")} />,
    cake: <BirthdayCake onRestart={() => nextStage("lock")} />,
  };

  return (
    <main className="birthday-app">
      <FloatingDecorations />

      <div className={`music-player-bar ${audioState.isPlaying ? "playing" : ""}`}>
        <button
          type="button"
          className="music-toggle-btn"
          onClick={() => musicBox.toggle()}
          aria-label={
            audioState.isPlaying
              ? "Pause birthday songs"
              : "Play birthday songs"
          }
          aria-pressed={audioState.isPlaying}
        >
          {audioState.isPlaying ? (
            <span className="music-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          ) : (
            <VolumeX size={15} />
          )}
          <Music size={14} />
          <span className="music-track-label">
            {audioState.isPlaying ? audioState.trackTitle : "Play Birthday Songs"}
          </span>
        </button>

        <button
          type="button"
          className="music-next-btn"
          onClick={() => musicBox.nextTrack()}
          aria-label="Next birthday song"
          title="Next Birthday Song"
        >
          <SkipForward size={14} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          className="stage-container"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
        >
          {stages[stage]}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
