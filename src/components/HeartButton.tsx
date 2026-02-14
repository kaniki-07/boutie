import { useState, useCallback } from "react";
import { Heart } from "lucide-react";

const LOVE_MESSAGE =
  "Hbiba dyali boutie ❤️, every moment with you is a treasure. You light up my life and fill my heart with joy. I love you more than words can express, and I'm so grateful to have you by my side. Forever yours.";

const HeartButton = () => {
  const [revealed, setRevealed] = useState(false);
  const [bursting, setBursting] = useState(false);
  const [miniHearts, setMiniHearts] = useState<
    { id: number; tx: string; ty: string }[]
  >([]);

  const handleClick = useCallback(() => {
    if (revealed) return;
    setBursting(true);

    // Spawn mini hearts
    const newHearts = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      tx: `${(Math.random() - 0.5) * 200}px`,
      ty: `${-60 - Math.random() * 120}px`,
    }));
    setMiniHearts(newHearts);

    setTimeout(() => {
      setRevealed(true);
      setBursting(false);
    }, 600);

    setTimeout(() => setMiniHearts([]), 1500);
  }, [revealed]);

  return (
    <div className="flex flex-col items-center gap-8 py-8 relative">
      {/* Mini floating hearts on burst */}
      {miniHearts.map((h) => (
        <span
          key={h.id}
          className="absolute text-primary text-lg pointer-events-none z-10"
          style={
            {
              "--tx": h.tx,
              "--ty": h.ty,
              animation: "mini-heart-float 1.2s ease-out forwards",
            } as React.CSSProperties
          }
        >
          ♥
        </span>
      ))}

      {/* Heart button */}
      {!revealed && (
        <button
          onClick={handleClick}
          className="relative group focus:outline-none"
          aria-label="Reveal love message"
        >
          {/* Burst ring */}
          {bursting && (
            <div
              className="absolute inset-0 rounded-full border-2 border-primary"
              style={{ animation: "burst 0.6s ease-out forwards" }}
            />
          )}

          <Heart
            className="w-20 h-20 text-primary fill-primary drop-shadow-lg transition-transform duration-300
              group-hover:scale-110 cursor-pointer"
            style={{
              animation: bursting
                ? "none"
                : "pulse-heart 1.5s ease-in-out infinite",
              filter: "drop-shadow(0 0 12px hsl(var(--valentine-rose) / 0.5))",
            }}
          />
          <span className="block mt-3 text-sm font-cursive text-muted-foreground text-center">
            Click to reveal
          </span>
        </button>
      )}

      {/* Love message */}
      {revealed && (
        <div
          className="max-w-lg text-center px-6"
          style={{ animation: "typewriter-fade 1s ease-out forwards" }}
        >
          <p className="text-2xl md:text-3xl font-cursive text-white leading-relaxed">
            {LOVE_MESSAGE}
          </p>
          <div className="mt-4 flex justify-center gap-2">
            {["💕", "🌹", "💕"].map((e, i) => (
              <span
                key={i}
                className="text-2xl"
                style={{
                  animation: `typewriter-fade 0.6s ${0.8 + i * 0.2}s ease-out both`,
                }}
              >
                {e}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HeartButton;
