"use client";

import Link from "next/link";
import { useState } from "react";
import { CarFront, Menu, X, Phone, ArrowRight } from "lucide-react";

const links = [
  ["/", "Home"], ["/services", "Services"], ["/fleet", "Our Fleet"],
  ["/gallery", "Gallery"], ["/about", "About Us"], ["/testimonials", "Reviews"], ["/booking", "Book a ride"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#080d16]/95 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
      <Link href="/" className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-400 text-slate-950"><CarFront size={25}/></span><span><span className="block text-lg font-black tracking-tight">ROUTEWISE<span className="text-amber-400">.</span></span><span className="block text-[9px] font-bold tracking-[.25em] text-slate-500">CAB & TRAVEL</span></span></Link>
      <nav className="hidden items-center gap-6 text-xs font-bold text-slate-400 lg:flex">{links.map(([href,label])=><Link key={href} href={href} className="transition hover:text-amber-300">{label}</Link>)}</nav>
      <div className="hidden items-center gap-4 sm:flex"><a href="tel:+919000000000" className="flex items-center gap-2 text-xs font-bold text-slate-300"><Phone size={14} className="text-amber-400"/> Call us</a><Link href="/#booking" className="rounded-xl bg-amber-400 px-4 py-3 text-xs font-black text-slate-950 hover:bg-amber-300">BOOK A RIDE <ArrowRight className="ml-1 inline" size={13}/></Link></div>
      <button aria-label="Toggle navigation" onClick={()=>setOpen(!open)} className="rounded-xl border border-white/10 p-2 lg:hidden">{open?<X/>:<Menu/>}</button>
    </div>
    {open&&<nav className="grid gap-4 border-t border-white/10 bg-[#0d1522] px-6 py-5 text-sm font-semibold text-slate-300 lg:hidden">{links.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/#booking" onClick={()=>setOpen(false)} className="text-amber-300">Book a ride</Link></nav>}
  </header>;
}

export function SiteFooter() {
  return <footer className="border-t border-white/[0.07] bg-[#060a12]"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8"><div><p className="text-xl font-black">ROUTEWISE<span className="text-amber-400">.</span></p><p className="mt-3 max-w-xs text-xs leading-6 text-slate-500">Thoughtful rides for everyday plans, airport runs and journeys beyond the city.</p></div><div><p className="text-xs font-black uppercase tracking-widest text-white">Explore</p><div className="mt-4 grid gap-3 text-xs text-slate-400"><Link href="/about">About us</Link><Link href="/services">Services</Link><Link href="/gallery">Gallery</Link><Link href="/testimonials">Testimonials</Link></div></div><div><p className="text-xs font-black uppercase tracking-widest text-white">Plan a ride</p><div className="mt-4 grid gap-3 text-xs text-slate-400"><Link href="/fleet">Explore fleet</Link><Link href="/#booking">Book a ride</Link><Link href="/#contact">Contact</Link></div></div><div><p className="text-xs font-black uppercase tracking-widest text-white">Made for the road</p><p className="mt-4 text-xs leading-6 text-slate-500">Ahmedabad, Gujarat<br/>Call details are demo placeholders.</p></div></div><div className="border-t border-white/[0.06] px-5 py-5 text-center text-[10px] text-slate-600">© {new Date().getFullYear()} Routewise. All rights reserved. <span className="text-amber-400">Drive happy.</span></div></footer>;
}

export function PageIntro({eyebrow,title,description}:{eyebrow:string;title:string;description:string}) {
  return <section className="relative overflow-hidden border-b border-white/[0.07] bg-[#0d1522]"><div className="absolute -right-24 -top-40 h-96 w-96 rounded-full bg-amber-400/[0.08] blur-3xl"/><div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28"><p className="text-[10px] font-black uppercase tracking-[.24em] text-amber-400">{eyebrow}</p><h1 className="mt-4 max-w-4xl text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">{description}</p></div></section>;
}
