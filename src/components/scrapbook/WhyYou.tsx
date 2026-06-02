import { useState } from "react";

const HEARTS = [
  { color: "var(--coral)", message: "You make me smile 🌷", delay: "0s" },
  { color: "var(--amber-soft)", message: "I love your laugh ✨", delay: "0.2s" },
  { color: "var(--pink-soft)", message: "I love being with you 🍓", delay: "0.4s" },
  { color: "var(--lavender)", message: "You're my favorite 💜", delay: "0.6s" },
];

export function WhyYou({ onContinue }: { onContinue: () => void }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative z-10">
      <div className="text-center mb-10 fade-up">
        <p className="font-hand text-xl text-muted-foreground">tap each heart</p>
        <h2 className="font-script text-5xl sm:text-6xl text-primary">Why you?</h2>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:gap-7 max-w-md w-full">
        {HEARTS.map((h, i) => {
          const isOpen = open[i];
          return (
            <button
              key={i}
              onClick={() => setOpen((s) => ({ ...s, [i]: true }))}
              className="glass aspect-square rounded-3xl flex items-center justify-center p-4 text-center hover:scale-[1.03] transition-transform fade-up"
              style={{ animationDelay: h.delay }}
            >
              {isOpen ? (
                <span className="font-hand text-xl sm:text-2xl text-foreground/80 leading-tight">
                  {h.message}
                </span>
              ) : (
                <svg
                  className="pulse-heart"
                  style={{ color: h.color, animationDelay: h.delay }}
                  width="72"
                  height="72"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 21s-7-4.5-9.5-9C.5 8 3 4 6.5 4c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3 3.5 0 6 4 4 8-2.5 4.5-9.5 9-9.5 9z" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <button
        onClick={onContinue}
        className="mt-12 px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:scale-105 transition-transform shadow-[var(--shadow-soft)]"
      >
        Continue →
      </button>
    </section>
  );
}
