
import React from "react";
import { motion } from "framer-motion";
import { BellRing, Newspaper, Send, Facebook, Instagram, Twitter, Youtube, WifiOff, Radio, Share2 } from "lucide-react";

// Simple fake data for demo
const headlines = [
  {
    id: 1,
    title: "Corte del Wi-Fi público: qué cambia en las plazas",
    kicker: "Ciudad",
    time: "Hace 1 h",
    image:
      "https://images.unsplash.com/photo-1508606572321-901ea443707f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Clima: alerta por vientos fuertes en la región",
    kicker: "Tiempo",
    time: "Hace 2 h",
    image:
      "https://images.unsplash.com/photo-1561489413-7184b59e53e3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Liga local: así quedó la tabla del fin de semana",
    kicker: "Deportes",
    time: "Hace 3 h",
    image:
      "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Noticias9DeJulio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* Top bar */}
      <div className="w-full bg-slate-900 text-white text-sm">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-3">
          <Radio className="w-4 h-4" />
          <span>Último momento •</span>
          <marquee className="flex-1">Corte de Internet gratuito en plazas de 9 de Julio: mirá el informe especial y la opinión de los vecinos.</marquee>
        </div>
      </div>

      {/* Header */}
      <header className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-900 text-white shadow-lg">
            <Newspaper className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Noticias de 9 de Julio</h1>
            <p className="text-sm text-slate-500 -mt-0.5">Actualidad local • rápido, claro y verificado</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition shadow">Enviar nota</button>
          <button className="px-4 py-2 rounded-full border border-slate-200 hover:bg-white transition flex items-center gap-2"><BellRing className="w-4 h-4"/>Seguí las alertas</button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 grid md:grid-cols-5 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-3 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1520975682031-c0bea6d802b4?q=80&w=1600&auto=format&fit=crop"
              alt="Plaza" className="w-full h-72 object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/>
            <div className="absolute bottom-0 p-5 text-white">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wide">
                <span className="bg-red-600/90 px-2 py-0.5 rounded">Último momento</span>
                <span className="opacity-80">Ciudad</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold mt-2 leading-tight">
                Ya no hay Internet gratis en las plazas: qué dice la cooperativa y cómo afecta a los barrios
              </h2>
              <div className="mt-3 flex items-center gap-3 text-sm opacity-90">
                <WifiOff className="w-4 h-4"/>
                <span>Redacción N9J • Hoy</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Side list */}
        <div className="md:col-span-2 grid gap-4">
          {headlines.map((h) => (
            <motion.a key={h.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              href="#" className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow hover:shadow-md transition">
              <div className="grid grid-cols-3">
                <img src={h.image} alt={h.title} className="col-span-1 h-28 w-full object-cover"/>
                <div className="col-span-2 p-3">
                  <div className="text-[10px] uppercase tracking-wide text-slate-500">{h.kicker} • {h.time}</div>
                  <h3 className="font-bold leading-snug group-hover:underline">{h.title}</h3>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-6xl mx-auto px-4 mt-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="max-w-xl">
            <h4 className="text-lg font-bold">Sumate al boletín diario</h4>
            <p className="text-slate-600 text-sm">Noticias clave en tu WhatsApp/Email cada mañana. Gratis.</p>
          </div>
          <form className="flex w-full md:w-auto gap-2">
            <input className="flex-1 md:w-80 px-4 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400" placeholder="Tu email o WhatsApp"/>
            <button className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition flex items-center gap-2"><Send className="w-4 h-4"/> Suscribirme</button>
          </form>
        </div>
      </section>

      {/* Social strip */}
      <section className="max-w-6xl mx-auto px-4 mt-10 grid md:grid-cols-4 gap-4">
        <a href="#" className="rounded-2xl border border-slate-200 bg-white p-5 shadow hover:shadow-md transition flex items-center gap-3">
          <Facebook className="w-5 h-5"/> Seguí en Facebook
        </a>
        <a href="#" className="rounded-2xl border border-slate-200 bg-white p-5 shadow hover:shadow-md transition flex items-center gap-3">
          <Instagram className="w-5 h-5"/> Instagram
        </a>
        <a href="#" className="rounded-2xl border border-slate-200 bg-white p-5 shadow hover:shadow-md transition flex items-center gap-3">
          <Twitter className="w-5 h-5"/> X/Twitter
        </a>
        <a href="#" className="rounded-2xl border border-slate-200 bg-white p-5 shadow hover:shadow-md transition flex items-center gap-3">
          <Youtube className="w-5 h-5"/> YouTube Shorts
        </a>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 mt-12 mb-10 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <Share2 className="w-4 h-4"/>
          <p>
            © {new Date().getFullYear()} Noticias de 9 de Julio — Redacción local. Para prensa y colaboraciones: redaccion@n9j.ar
          </p>
        </div>
      </footer>
    </div>
  );
}
