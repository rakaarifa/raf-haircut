import { motion } from "framer-motion";
import { siteData } from "./data";
import { MapPin, Clock, Mail, Star, ShoppingBag, Scissors, ChevronRight } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-neutral-300 font-sans selection:bg-amber-500 selection:text-black">
      
      {/* Navbar Minimalis */}
      <nav className="fixed w-full z-50 bg-[#050505]/90 backdrop-blur-md border-b border-white/5 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tighter text-white">{siteData.hero.title}</h1>
          <a href="#booking" className="text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-white transition-colors">Reservasi</a>
        </div>
      </nav>

      {/* Hero */}
      <header className="pt-40 pb-24 px-6 text-center">
        <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8">{siteData.hero.subtitle}</h1>
        <button onClick={() => window.open(siteData.hero.ctaLink, '_blank')} className="bg-white text-black px-10 py-4 font-bold uppercase hover:bg-amber-500 transition-colors">
          Booking via Instagram
        </button>
      </header>

      {/* Services */}
      <section className="py-20 px-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-serif text-white mb-12 text-center">Layanan & Harga</h2>
        <div className="space-y-4">
          {siteData.services.map((svc, i) => (
            <div key={i} className="flex items-center gap-4 p-6 bg-white/[0.02] border border-white/5">
              <Scissors className="text-amber-500" size={24} />
              <div className="flex-1">
                <h3 className="font-bold text-white">{svc.name}</h3>
                <p className="text-neutral-500 text-sm">{svc.desc}</p>
              </div>
              <div className="text-amber-500 font-bold">{svc.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Meet The Barbers */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-serif text-white mb-12 text-center">Barber Kami</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {siteData.team.map((barber, i) => (
            <div key={i} className="group relative overflow-hidden">
              {/* FIX: Kalau gambar lokal gak muncul, ganti src ke URL langsung buat testing */}
              <img src={barber.img} alt={barber.name} className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute bottom-0 p-6 w-full bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white font-bold text-lg">{barber.name}</h3>
                <p className="text-amber-500 text-sm">{barber.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="bg-black pt-20 pb-10 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Info */}
          <div>
            <h2 className="text-xl font-bold text-white mb-6">{siteData.hero.title}</h2>
            <p className="text-neutral-500 text-sm leading-relaxed mb-4">
              {siteData.hero.desc}
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Menu</h3>
            <ul className="space-y-4">
              {['Home', 'Services', 'Barbers', 'Contact'].map((link) => (
                <li key={link}><a href="#" className="text-neutral-400 hover:text-amber-500 transition-colors flex items-center gap-2"><ChevronRight size={14}/> {link}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Kontak</h3>
            <div className="space-y-4 text-neutral-400 text-sm">
              <p className="flex items-center gap-3"><MapPin size={16} className="text-amber-500"/> {siteData.contact.address}</p>
              <p className="flex items-center gap-3"><Clock size={16} className="text-amber-500"/> {siteData.contact.hours}</p>
              <p className="flex items-center gap-3"><Mail size={16} className="text-amber-500"/> {siteData.contact.email}</p>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-neutral-700 text-xs">
          © 2026 {siteData.hero.title}. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}