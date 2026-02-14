"use client";

import { motion } from "framer-motion";
import { Film, IndianRupee, Clapperboard } from "lucide-react";

const films = [
  { title: "The Last Monsoon", genre: "Drama", budget: "₹1.5 Cr", raised: "₹42 L" },
  { title: "Startup Shaadi", genre: "Rom-Com", budget: "₹90 L", raised: "₹20 L" },
  { title: "Project Kaal", genre: "Thriller", budget: "₹2.2 Cr", raised: "₹1.1 Cr" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="text-center py-24 px-6 bg-gradient-to-b from-black via-neutral-900 to-black">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          Invest in Films. Become a Producer.
        </motion.h1>

        <p className="mt-6 text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto">
          India’s premium fractional film production platform. Start investing
          from ₹25,000 and participate in real cinema creation with transparent
          budgets and legal protection.
        </p>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {[
          {
            icon: <Clapperboard className="w-10 h-10" />,
            title: "Creators Pitch",
            desc: "Directors and writers submit verified film projects with budgets and timelines.",
          },
          {
            icon: <IndianRupee className="w-10 h-10" />,
            title: "Invest Securely",
            desc: "Invest ₹25K–₹10L via structured legal agreements and protected payment flow.",
          },
          {
            icon: <Film className="w-10 h-10" />,
            title: "Earn & Get Credits",
            desc: "Receive revenue participation, producer credits, and premiere access.",
          },
        ].map((item, i) => (
          <div key={i} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 text-center space-y-4">
            <div className="flex justify-center">{item.icon}</div>
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-neutral-400">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* FEATURED FILMS */}
      <section className="py-20 px-6 bg-neutral-950">
        <h2 className="text-4xl font-bold text-center mb-12">Featured Film Pitches</h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {films.map((film, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4">
                <div className="aspect-video bg-neutral-800 rounded-xl flex items-center justify-center">
                  <Film className="w-12 h-12 text-neutral-500" />
                </div>

                <h3 className="text-2xl font-semibold">{film.title}</h3>
                <p className="text-neutral-400">Genre: {film.genre}</p>
                <p className="text-neutral-400">Budget: {film.budget}</p>
                <p className="text-neutral-400">Raised: {film.raised}</p>

                <button className="w-full mt-4 bg-white text-black py-2 rounded-xl font-semibold">
                  View Pitch
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-800 py-10 text-center text-neutral-500">
        © {new Date().getFullYear()} ProduceAFilm.com — All rights reserved.
      </footer>
    </div>
  );
}
