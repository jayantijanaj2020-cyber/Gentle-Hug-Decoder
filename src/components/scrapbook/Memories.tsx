import { useState } from "react";
import m1 from "@/assets/memory1.jpg";
import m2 from "@/assets/memory2.jpg";
import m3 from "@/assets/memory3.jpg";
import m4 from "@/assets/memory4.jpg";

const MEMORIES = [
  { src: m1, caption: "the day we first hugged" },
  { src: m2, caption: "strawberry afternoons 🍓" },
  { src: m3, caption: "our quiet sunsets" },
  { src: m4, caption: "stargazing together ✨" },
];

export function Memories({ onContinue }: { onContinue: () => void }) {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % MEMORIES.length);
  const prev = () => setI((p) => (p - 1 + MEMORIES.length) % MEMORIES.length);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative z-10">
      <div className="text-center mb-8 fade-up">
        <p className="font-hand text-xl text-muted-foreground">our little</p>
        <h2 className="font-script text-5xl sm:text-6xl text-primary">Memories</h2>
      </div>

      <div className="relative w-full max-w-sm">
        <div className="polaroid rounded-md">
          <div className="grainy overflow-hidden rounded-sm">
            <img
              key={i}
              src={MEMORIES[i].src}
              alt={MEMORIES[i].caption}
              width={768}
              height={768}
              loading="lazy"
              className="w-full aspect-square object-cover fade-up"
            />
          </div>
          <p className="font-hand text-2xl text-center mt-3 text-foreground/80">
            {MEMORIES[i].caption}
          </p>
        </div>

        <button
          onClick={prev}
          aria-label="previous"
          className="absolute -left-2 top-1/2 -translate-y-1/2 glass w-11 h-11 rounded-full flex items-center justify-center text-primary text-xl"
        >
          ‹
        </button>
        <button
          onClick={next}
          aria-label="next"
          className="absolute -right-2 top-1/2 -translate-y-1/2 glass w-11 h-11 rounded-full flex items-center justify-center text-primary text-xl"
        >
          ›
        </button>
      </div>

      <div className="flex gap-2 mt-6">
        {MEMORIES.map((_, idx) => (
          <span
            key={idx}
            className={`h-2 rounded-full transition-all ${idx === i ? "w-6 bg-primary" : "w-2 bg-primary/30"}`}
          />
        ))}
      </div>

      <button
        onClick={onContinue}
        className="mt-10 px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:scale-105 transition-transform shadow-[var(--shadow-soft)]"
      >
        Continue →
      </button>
    </section>
  );
}
