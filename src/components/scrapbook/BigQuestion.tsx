import { useState, type CSSProperties } from "react";
import confetti from "canvas-confetti";

export function BigQuestion({ onContinue }: { onContinue: () => void }) {
  const [yes, setYes] = useState(false);
  const [noStyle, setNoStyle] = useState<CSSProperties>({});

  const dodge = () => {
    const x = (Math.random() - 0.5) * 280;
    const y = (Math.random() - 0.5) * 240;
    setNoStyle({
      transform: `translate(${x}px, ${y}px) rotate(${(Math.random() - 0.5) * 30}deg)`,
      transition: "transform 0.25s ease",
    });
  };

  const sayYes = () => {
    setYes(true);
    const fire = (particleRatio: number, opts: confetti.Options) =>
      confetti({
        origin: { y: 0.6 },
        particleCount: Math.floor(200 * particleRatio),
        colors: ["#ff8fab", "#ffc8dd", "#ffafcc", "#cdb4db", "#fde2e4"],
        ...opts,
      });
    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative z-10">
      {!yes ? (
        <>
          <div className="text-center mb-12 fade-up">
            <p className="font-hand text-xl text-muted-foreground">a tiny question...</p>
            <h2 className="font-script text-5xl sm:text-6xl text-primary leading-tight">
              Will you be<br />my Valentine?
            </h2>
          </div>

          <div className="flex gap-6 items-center relative">
            <button
              onClick={sayYes}
              className="px-10 py-4 rounded-full bg-primary text-primary-foreground font-script text-3xl hover:scale-110 transition-transform shadow-[var(--shadow-soft)]"
            >
              Yes 💕
            </button>
            <button
              onMouseEnter={dodge}
              onTouchStart={dodge}
              onClick={dodge}
              style={noStyle}
              className="px-6 py-3 rounded-full glass text-foreground/60 font-medium"
            >
              No
            </button>
          </div>
          <p className="font-hand text-base text-muted-foreground mt-12 text-center max-w-xs">
            (psst... the "no" button is a little shy)
          </p>
        </>
      ) : (
        <div className="text-center fade-up">
          <div className="text-7xl mb-4">🎉</div>
          <h2 className="font-script text-6xl sm:text-7xl text-primary mb-4">YAYYY! ❤️</h2>
          <p className="font-hand text-2xl text-foreground/80 mb-10">
            you just made me the happiest 🥺
          </p>
          <button
            onClick={onContinue}
            className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:scale-105 transition-transform shadow-[var(--shadow-soft)]"
          >
            One more thing →
          </button>
        </div>
      )}
    </section>
  );
}
