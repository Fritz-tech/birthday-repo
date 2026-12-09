import { useMemo } from "react";

const FLOATING_SYMBOLS = ["💖", "✨", "🌸", "⭐", "🤍", "🎀", "🌷"];

export default function FloatingDecorations() {
  const floatingItems = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        symbol: FLOATING_SYMBOLS[i % FLOATING_SYMBOLS.length],
        left: `${(i * 5.7 + (i % 3) * 2.1) % 96}%`,
        size: 13 + (i % 4) * 4,
        duration: 13 + (i % 6) * 2.5,
        delay: -(i * 1.4),
        drift: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10)}px`,
        spin: `${(i % 2 === 0 ? 1 : -1) * (15 + (i % 3) * 12)}deg`,
        opacity: 0.28 + (i % 3) * 0.12,
      })),
    []
  );

  const twinkleDots = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${(i * 4.5 + 3) % 97}%`,
        top: `${(i * 7.3 + 5) % 94}%`,
        size: 4 + (i % 3) * 3,
        duration: 2.6 + (i % 4) * 0.8,
        delay: (i % 5) * 0.45,
      })),
    []
  );

  return (
    <div className="floating-decorations" aria-hidden="true">
      {twinkleDots.map((dot) => (
        <span
          key={`dot-${dot.id}`}
          className="twinkle-dot"
          style={{
            left: dot.left,
            top: dot.top,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDuration: `${dot.duration}s`,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}

      {floatingItems.map((item) => (
        <span
          key={`float-${item.id}`}
          className="floating-item"
          style={{
            left: item.left,
            fontSize: `${item.size}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
            "--drift": item.drift,
            "--spin": item.spin,
            "--item-opacity": item.opacity,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}
