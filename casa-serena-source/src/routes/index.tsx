import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import hero from "../assets/hero.jpg";
import roomGarden from "../assets/room-garden.jpg";
import roomSuite from "../assets/room-suite.jpg";
import roomClassic from "../assets/room-classic.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Casa Serena — Boutique Coastal Hotel" },
      { name: "description", content: "Sea-view rooms, an olive-grove terrace and slow mornings. Book your stay at Casa Serena." },
      { property: "og:title", content: "Casa Serena — Boutique Coastal Hotel" },
      { property: "og:description", content: "Sea-view rooms and slow mornings. Book your stay." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ROOMS = [
  { id: "classic", name: "Olive Room", price: 140, guests: 2, img: roomClassic, desc: "Stone walls, a rattan reading chair and a window onto the olive grove." },
  { id: "garden", name: "Sea View Double", price: 210, guests: 2, img: roomGarden, desc: "Linen-dressed bed, terracotta floors and the sea just outside." },
  { id: "suite", name: "Terrace Suite", price: 340, guests: 4, img: roomSuite, desc: "A private balcony, separate lounge and the best sunset in the house." },
];

function nightsBetween(a: string, b: string) {
  if (!a || !b) return 0;
  const n = Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000);
  return n > 0 ? n : 0;
}

function Index() {
  const [roomId, setRoomId] = useState("garden");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0]!;
  const nights = nightsBetween(checkIn, checkOut);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name") ?? "");
    setDone(`Thank you, ${name}. Your request for the ${room.name} (${nights} night${nights === 1 ? "" : "s"}) has been received — we'll confirm by email shortly.`);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5 text-primary-foreground md:px-12">
        <span className="font-display text-2xl tracking-wide">Casa Serena</span>
        <nav className="hidden gap-8 text-sm uppercase tracking-[0.2em] sm:flex">
          <a href="#rooms">Rooms</a><a href="#book">Book</a>
        </nav>
      </header>

      <section className="relative h-[88vh] min-h-[560px] overflow-hidden">
        <img src={hero} alt="Casa Serena terrace and pool overlooking the sea at golden hour" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-foreground/70 via-foreground/20 to-transparent" />
        <div className="relative flex h-full flex-col justify-end px-6 pb-20 text-primary-foreground md:px-12">
          <p className="mb-4 text-sm uppercase tracking-[0.3em]">Boutique hotel by the sea</p>
          <h1 className="font-display max-w-3xl text-5xl leading-[1.05] md:text-7xl">Slow mornings, salt air, and nowhere to be.</h1>
          <a href="#book" className="mt-8 w-fit rounded-full bg-primary px-8 py-3 text-sm uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-primary/85">Book your stay</a>
        </div>
      </section>

      <section id="rooms" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm uppercase tracking-[0.3em] text-primary">Stay</p>
        <h2 className="font-display mt-2 text-4xl md:text-5xl">Our rooms</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {ROOMS.map((r) => (
            <article key={r.id} className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-sm bg-muted">
                <img src={r.img} alt={r.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl">{r.name}</h3>
                <span className="shrink-0 text-sm text-muted-foreground">from ${r.price}/night</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.desc} Sleeps {r.guests}.</p>
              <button onClick={() => { setRoomId(r.id); document.getElementById("book")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-4 text-sm uppercase tracking-[0.2em] text-primary underline-offset-4 hover:underline">Select room</button>
            </article>
          ))}
        </div>
      </section>

      <section id="book" className="bg-secondary py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Reserve</p>
            <h2 className="font-display mt-2 text-4xl md:text-5xl">Book your stay</h2>
            <p className="mt-4 max-w-sm text-muted-foreground">Breakfast on the terrace is included with every room. Free cancellation up to 48 hours before arrival.</p>
            <div className="mt-10 rounded-sm border border-border bg-card p-6">
              <p className="text-sm text-muted-foreground">Your selection</p>
              <p className="font-display mt-1 text-2xl">{room.name}</p>
              <p className="mt-4 text-sm">{nights > 0 ? `${nights} night${nights === 1 ? "" : "s"} × $${room.price}` : "Choose your dates"}</p>
              <p className="font-display mt-1 text-3xl">${nights * room.price}</p>
            </div>
          </div>

          {done ? (
            <div role="status" className="flex items-center rounded-sm bg-card p-10 font-display text-2xl leading-snug">{done}</div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 rounded-sm bg-card p-8 sm:grid-cols-2">
              <Field label="Room" className="sm:col-span-2">
                <select value={roomId} onChange={(e) => setRoomId(e.target.value)} className={inputCls}>
                  {ROOMS.map((r) => <option key={r.id} value={r.id}>{r.name} — ${r.price}/night</option>)}
                </select>
              </Field>
              <Field label="Check-in"><input type="date" required value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={inputCls} /></Field>
              <Field label="Check-out"><input type="date" required min={checkIn} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className={inputCls} /></Field>
              <Field label="Guests"><input type="number" name="guests" min={1} max={room.guests} defaultValue={2} required className={inputCls} /></Field>
              <Field label="Full name"><input name="name" required className={inputCls} /></Field>
              <Field label="Email" className="sm:col-span-2"><input type="email" name="email" required className={inputCls} /></Field>
              <button type="submit" disabled={nights === 0} className="rounded-full bg-primary px-8 py-3 text-sm uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-primary/85 disabled:opacity-50 sm:col-span-2">Request booking</button>
            </form>
          )}
        </div>
      </section>

      <footer className="px-6 py-10 text-center text-sm text-muted-foreground">© Casa Serena · [Address] · [Phone]</footer>
    </div>
  );
}

const inputCls = "w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm outline-hidden focus:border-primary";

function Field({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`flex flex-col gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground ${className ?? ""}`}>
      {label}{children}
    </label>
  );
}
