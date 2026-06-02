import bear from "@/assets/bear.png";

export function Letter() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative z-10">
      <div className="text-center mb-8 fade-up">
        <p className="font-hand text-xl text-muted-foreground">a little note</p>
        <h2 className="font-script text-5xl sm:text-6xl text-primary">For You</h2>
      </div>

      <article
        className="polaroid rounded-md max-w-md w-full"
        style={{ transform: "rotate(-1deg)" }}
      >
        <div className="bg-[oklch(0.985_0.015_70)] p-6 rounded-sm">
          <p className="font-hand text-2xl text-foreground/85 leading-relaxed">
            my dearest,
            <br />
            <br />
            if i had to pick a favorite part of every day, it'd be every single moment with you. you make ordinary things feel like magic — your laugh, the way you scrunch your nose, the little things you say that stay with me long after.
            <br />
            <br />
            thank you for being my safe place, my favorite hello, and my hardest goodbye. i'm so lucky it's you.
            <br />
            <br />
            <span className="font-script text-3xl text-primary">forever yours,</span>
            <br />
            <span className="font-script text-3xl text-primary">me 💗</span>
          </p>
        </div>
      </article>

      <img
        src={bear}
        alt="cute bear holding a heart"
        width={200}
        height={200}
        loading="lazy"
        className="w-40 h-40 mt-8 bobble drop-shadow-[0_10px_20px_rgba(255,150,170,0.35)]"
      />
      <p className="font-script text-2xl text-primary mt-2">the end... or just the beginning ✨</p>
    </section>
  );
}
