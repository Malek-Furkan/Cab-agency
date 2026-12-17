"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight, CarFront, CalendarDays, MapPin, Clock3, ShieldCheck,
  Menu, X, Phone, CheckCircle2, Star, Route, Users,
} from "lucide-react";

const fleet = [
  { name: "Hatchback", detail: "Compact rides for city travel", seats: "4 seats", price: "₹11/km", icon: "🚗" },
  { name: "Sedan", detail: "Comfortable everyday journeys", seats: "4 seats", price: "₹13/km", icon: "🚘" },
  { name: "SUV", detail: "Extra room for family & luggage", seats: "6–7 seats", price: "₹18/km", icon: "🚙" },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [minimumPickupDate, setMinimumPickupDate] = useState("");

  useEffect(() => {
    // Read the browser-local date only after hydration to keep SSR and client HTML identical.
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
      .toISOString()
      .slice(0, 10);
    setMinimumPickupDate(localDate);
  }, []);
  const [tripType, setTripType] = useState("One way");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setNotice(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerEmail,
          tripType: tripType === "One way" ? "one-way" : tripType === "Round trip" ? "round-trip" : "local",
          pickup,
          drop,
          pickupDate: new Date(date).toISOString(),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not submit your ride request.");
      setNotice({ type: "success", text: `Request received! Your reference is ${result.booking.reference}. Our team will contact you to confirm.` });
    } catch (error) {
      setNotice({ type: "error", text: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <div className="bg-[#111827] px-5 py-2 text-center text-xs font-medium tracking-wide text-slate-300">
        Your journey, our priority <span className="mx-2 text-amber-400">✦</span> Reliable rides. Thoughtful service.
      </div>
      <header className="relative z-20 border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-400 text-slate-950"><CarFront size={25}/></span>
            <span><span className="block text-lg font-black tracking-tight">ROUTEWISE<span className="text-amber-500">.</span></span><span className="block text-[9px] font-bold tracking-[.22em] text-slate-400">CAB & TRAVEL</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a className="transition hover:text-amber-600" href="#services">Services</a>
            <a className="transition hover:text-amber-600" href="#fleet">Our fleet</a>
            <a className="transition hover:text-amber-600" href="#why-us">Why Routewise</a>
            <a className="transition hover:text-amber-600" href="#contact">Contact</a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <a href="tel:+919000000000" className="flex items-center gap-2 text-sm font-bold text-slate-700"><Phone size={15}/> Call us</a>
            <a href="#booking" className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-amber-300">Book a cab <ArrowRight className="ml-2 inline" size={15}/></a>
          </div>
          <button aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg border border-slate-200 p-2 md:hidden">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        {menuOpen && <nav className="grid gap-4 border-t border-slate-100 bg-white px-6 py-5 text-sm font-semibold md:hidden"><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#fleet" onClick={() => setMenuOpen(false)}>Our fleet</a><a href="#why-us" onClick={() => setMenuOpen(false)}>Why Routewise</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></nav>}
      </header>

      <section className="relative isolate bg-[#111827]">
        <div className="absolute inset-0 -z-10 opacity-30" style={{backgroundImage:"radial-gradient(circle at 75% 30%, #b7791f 0, transparent 28%), radial-gradient(circle at 12% 90%, #334155 0, transparent 35%)"}}/>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-amber-300"><span className="h-2 w-2 rounded-full bg-emerald-400"/> Rides made refreshingly simple</div>
            <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">Go places.<br/><span className="text-amber-400">We’ll get you</span><br/>there.</h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">From quick city rides to outstation journeys, travel comfortably with dependable drivers and a fleet that fits your plans.</p>
            <div className="mt-9 flex flex-wrap gap-6 text-sm font-semibold text-slate-300"><span className="flex items-center gap-2"><ShieldCheck className="text-amber-400" size={18}/> Verified drivers</span><span className="flex items-center gap-2"><Clock3 className="text-amber-400" size={18}/> On-time pickups</span></div>
          </div>
          <div id="booking" className="rounded-[28px] bg-white p-6 shadow-2xl shadow-black/20 sm:p-8">
            <div className="mb-6 flex items-start justify-between"><div><p className="text-xs font-black uppercase tracking-[.18em] text-amber-600">Plan your ride</p><h2 className="mt-2 text-2xl font-black tracking-tight">Where to next?</h2></div><span className="rounded-2xl bg-amber-50 p-3 text-amber-600"><Route size={24}/></span></div>
            <div className="mb-6 flex rounded-xl bg-slate-100 p-1">{["One way","Round trip","Local"].map(t=><button key={t} onClick={()=>setTripType(t)} className={`flex-1 rounded-lg px-2 py-2.5 text-xs font-bold transition sm:text-sm ${tripType===t?"bg-white text-slate-900 shadow-sm":"text-slate-500"}`}>{t}</button>)}</div>
            <form onSubmit={handleSearch} className="space-y-4">
              <label className="block"><span className="mb-2 block text-xs font-bold text-slate-500">YOUR NAME</span><input required minLength={2} maxLength={100} value={customerName} onChange={e=>setCustomerName(e.target.value)} placeholder="Full name" className="w-full rounded-xl border border-slate-200 px-4 py-4 text-sm outline-none transition focus:border-amber-400"/></label>
              <label className="block"><span className="mb-2 block text-xs font-bold text-slate-500">MOBILE NUMBER</span><input required minLength={8} maxLength={20} value={customerPhone} onChange={e=>setCustomerPhone(e.target.value)} placeholder="Contact number" className="w-full rounded-xl border border-slate-200 px-4 py-4 text-sm outline-none transition focus:border-amber-400"/></label>
              <label className="block"><span className="mb-2 block text-xs font-bold text-slate-500">EMAIL (OPTIONAL)</span><input type="email" value={customerEmail} onChange={e=>setCustomerEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 px-4 py-4 text-sm outline-none transition focus:border-amber-400"/></label>
              <label className="block"><span className="mb-2 block text-xs font-bold text-slate-500">PICKUP LOCATION</span><span className="flex items-center gap-3 rounded-xl border border-slate-200 px-4"><MapPin className="shrink-0 text-emerald-600" size={18}/><input required value={pickup} onChange={e=>setPickup(e.target.value)} placeholder="Enter pickup city or address" className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-slate-400"/></span></label>
              <label className="block"><span className="mb-2 block text-xs font-bold text-slate-500">DROP LOCATION</span><span className="flex items-center gap-3 rounded-xl border border-slate-200 px-4"><MapPin className="shrink-0 text-rose-500" size={18}/><input required value={drop} onChange={e=>setDrop(e.target.value)} placeholder="Where are you going?" className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-slate-400"/></span></label>
              <label className="block"><span className="mb-2 block text-xs font-bold text-slate-500">PICKUP DATE</span><span className="flex items-center gap-3 rounded-xl border border-slate-200 px-4"><CalendarDays className="shrink-0 text-slate-400" size={18}/><input required type="date" min={minimumPickupDate || undefined} value={date} onChange={e=>setDate(e.target.value)} className="w-full bg-transparent py-4 text-sm outline-none"/></span></label>
              <button disabled={submitting} className="w-full rounded-xl bg-amber-400 py-4 text-sm font-black text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60" type="submit">{submitting ? "Sending request..." : "Request a cab"} <ArrowRight className="ml-2 inline" size={16}/></button>
              {notice && <p role="status" aria-live="polite" className={`rounded-xl p-3 text-sm font-semibold ${notice.type === "success" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>{notice.text}</p>}
            </form>
            <p className="mt-4 text-center text-[11px] text-slate-400">No payment required to check your ride options.</p>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-amber-50/70">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 lg:px-8">
          {[["4.9/5","Customer satisfaction"],["24/7","Booking assistance"],["100%","Verified driver focus"]].map(([v,l])=><div key={l} className="flex items-center justify-center gap-3"><span className="text-2xl font-black text-slate-900">{v}</span><span className="text-xs font-semibold text-slate-500">{l}</span></div>)}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mx-auto mb-12 max-w-xl text-center"><p className="text-xs font-black uppercase tracking-[.2em] text-amber-600">Travel your way</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">One ride partner. Every kind of journey.</h2><p className="mt-4 text-sm leading-7 text-slate-500">Thoughtful travel options for everyday plans, special occasions and everything in between.</p></div>
        <div className="grid gap-5 md:grid-cols-3">
          {[["City rides","Quick, convenient trips around town.","🏙️"],["Outstation trips","Comfortable journeys between cities.","🛣️"],["Airport transfers","Easy pickups and drop-offs, on your schedule.","✈️"]].map(([title,desc,emoji])=><article key={title} className="rounded-3xl border border-slate-100 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-50 text-3xl">{emoji}</span><h3 className="mt-6 text-xl font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p><a href="#booking" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-amber-700">Book this ride <ArrowRight size={15}/></a></article>)}
        </div>
      </section>

      <section id="fleet" className="bg-[#f7f8fa] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="mb-10 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-black uppercase tracking-[.2em] text-amber-600">Find your fit</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">A ride for every plan.</h2></div><a href="#booking" className="text-sm font-extrabold text-slate-700">Explore booking options <ArrowRight className="ml-1 inline" size={15}/></a></div>
          <div className="grid gap-5 md:grid-cols-3">{fleet.map(car=><article key={car.name} className="rounded-3xl border border-slate-100 bg-white p-7"><div className="flex items-center justify-between"><span className="text-5xl">{car.icon}</span><span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">Available on request</span></div><h3 className="mt-7 text-xl font-black">{car.name}</h3><p className="mt-1 text-sm text-slate-500">{car.detail}</p><div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-xs font-bold text-slate-500"><span><Users className="mr-1 inline" size={14}/>{car.seats}</span><span className="text-base font-black text-slate-900">{car.price}</span></div></article>)}</div>
        </div>
      </section>

      <section id="why-us" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div><p className="text-xs font-black uppercase tracking-[.2em] text-amber-600">The Routewise difference</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Good journeys start with feeling looked after.</h2><p className="mt-5 max-w-lg text-sm leading-7 text-slate-500">We bring together dependable service, clear communication and comfortable vehicles to make every trip feel straightforward.</p><a href="#booking" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white hover:bg-slate-700">Plan your journey <ArrowRight size={16}/></a></div>
        <div className="grid gap-4 sm:grid-cols-2">{[[ShieldCheck,"Driver-first safety","A focus on verified drivers and responsible service."],[Clock3,"Respect for your time","Pickup planning that keeps your day moving."],[Star,"Comfort that matters","Vehicle options for solo, family and group travel."],[CheckCircle2,"Clear communication","Helpful updates from booking to drop-off."]].map(([Icon,title,desc])=>{const I=Icon as typeof ShieldCheck;return <div key={String(title)} className="rounded-2xl border border-slate-100 p-6"><I className="text-amber-500" size={25}/><h3 className="mt-4 font-extrabold">{String(title)}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{String(desc)}</p></div>})}</div>
      </section>

      <footer id="contact" className="bg-[#111827] text-white"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:px-8"><div><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-400 text-slate-950"><CarFront/></span><span className="text-lg font-black">ROUTEWISE.</span></div><p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">Making everyday travel and long-distance journeys feel a little easier.</p></div><div className="md:text-right"><p className="text-xs font-black uppercase tracking-[.2em] text-amber-400">Let’s get moving</p><a href="#booking" className="mt-3 inline-block text-2xl font-black hover:text-amber-300">Ready for your next ride?</a><p className="mt-3 text-sm text-slate-400">Contact details can be configured in agency settings.</p></div></div><div className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-500">© 2026 Routewise Cab & Travel. All rights reserved.</div></footer>
    </main>
  );
}
