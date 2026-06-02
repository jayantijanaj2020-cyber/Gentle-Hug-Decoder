import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { FloatingHearts } from "@/components/FloatingHearts";
import { Landing } from "@/components/scrapbook/Landing";
import { WhyYou } from "@/components/scrapbook/WhyYou";
import { Memories } from "@/components/scrapbook/Memories";
import { BigQuestion } from "@/components/scrapbook/BigQuestion";
import { Letter } from "@/components/scrapbook/Letter";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "For You 💗 — A little love note" },
      {
        name: "description",
        content: "An interactive romantic scrapbook — soft pink, cinematic, made just for you.",
      },
      { property: "og:title", content: "For You 💗" },
      { property: "og:description", content: "Open the gift — a tiny love note inside." },
    ],
  }),
});

function Index() {
  const [step, setStep] = useState(0);
  const refs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  const advance = (next: number) => {
    setStep((s) => Math.max(s, next));
    setTimeout(() => {
      refs[next]?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <main className="bg-wavy bg-grid relative">
      <FloatingHearts count={16} />

      <div ref={refs[0]}>
        <Landing onOpen={() => advance(1)} />
      </div>

      {step >= 1 && (
        <div ref={refs[1]}>
          <WhyYou onContinue={() => advance(2)} />
        </div>
      )}

      {step >= 2 && (
        <div ref={refs[2]}>
          <Memories onContinue={() => advance(3)} />
        </div>
      )}

      {step >= 3 && (
        <div ref={refs[3]}>
          <BigQuestion onContinue={() => advance(4)} />
        </div>
      )}

      {step >= 4 && (
        <div ref={refs[4]}>
          <Letter />
        </div>
      )}
    </main>
  );
}
