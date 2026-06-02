import { useMemo } from "react";

const COLORS = ["#ffb3c1", "#ffd6a5", "#fbc4ab", "#d8b4fe", "#fda4af"];

export function FloatingHearts({ count = 14 }: { count?: number }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 14 + Math.random() * 26,
        duration: 9 + Math.random() * 12,
        delay: Math.random() * 10,
        color: COLORS[i % COLORS.length],
      })),
    [count],
  );

  return (
    <>
      {hearts.map((h) => (
        <svg
          key={h.id}
          className="float-heart"
          style={{
            left: `${h.left}%`,
            width: h.size,
            height: h.size,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            color: h.color,
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M12 21s-7-4.5-9.5-9C.5 8 3 4 6.5 4c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3 3.5 0 6 4 4 8-2.5 4.5-9.5 9-9.5 9z" />
        </svg>
      ))}
    </>
  );
}
