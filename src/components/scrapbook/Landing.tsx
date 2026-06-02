import gift from "@/assets/gift.png";

export function Landing({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative z-10">
      <div className="fade-up text-center max-w-md">
        <p className="font-hand text-2xl text-primary/70 mb-2">a little something for you...</p>
        <h1 className="font-script text-6xl sm:text-7xl text-primary leading-none mb-8">
          Hey Cutiepie
        </h1>
        <div className="bobble inline-block mb-8">
          <img
            src={gift}
            alt="Cute bear holding a gift"
            width={260}
            height={260}
            className="w-56 h-56 sm:w-64 sm:h-64 drop-shadow-[0_15px_25px_rgba(255,150,170,0.4)]"
          />
        </div>
        <div>
          <button
            onClick={onOpen}
            className="glass px-10 py-4 rounded-full font-script text-3xl text-primary hover:scale-105 transition-transform shadow-[0_8px_30px_rgba(255,150,170,0.35)]"
          >
            Open it 💝
          </button>
        </div>
        <p className="font-hand text-lg text-muted-foreground mt-8 animate-pulse">
          ↓ tap to unwrap ↓
        </p>
      </div>
    </section>
  );
}
