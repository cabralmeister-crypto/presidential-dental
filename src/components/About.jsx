import { motion } from "framer-motion";
import { Award, HeartHandshake, Clock, Train } from "lucide-react";
import { practice } from "../data";

const highlights = [
  {
    icon: HeartHandshake,
    title: "Judgment-free, gentle care",
    desc: "Nervous about the dentist? You're in the right place. We move at your pace.",
  },
  {
    icon: Award,
    title: "Modern technology",
    desc: "Digital X-rays, digital dentures, and same-day solutions for less time in the chair.",
  },
  {
    icon: Train,
    title: "Easy to reach",
    desc: "In the West Loop near the train — convenient before or after work.",
  },
  {
    icon: Clock,
    title: "Respect for your time",
    desc: "On-schedule appointments and same-day room for dental emergencies.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-brand-50/60 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 container-px lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 to-brand-500 p-10 text-white shadow-soft">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/15 text-4xl font-display backdrop-blur">
              PM
            </div>
            <p className="mt-6 font-display text-3xl font-600">
              {practice.dentist}
            </p>
            <p className="mt-1 text-brand-100">Lead Dentist & Founder</p>
            <p className="mt-6 leading-relaxed text-brand-50/90">
              "My goal is simple — to give every patient a reason to smile, and to
              make the experience of getting there as comfortable as possible."
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 text-center">
              <Stat value="40+" label="Years caring for Chicago" />
              <Stat value={`${practice.rating}★`} label="Patient rating" />
              <Stat value="100%" label="Focused on comfort" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            Why Presidential Dental
          </p>
          <h2 className="mt-3 font-display text-4xl font-600 tracking-tight text-ink sm:text-5xl">
            Care that feels personal, not rushed
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/60">
            For over four decades, neighbors in the West Loop and across Chicago
            have trusted us with their smiles. We treat every patient like family —
            because most of them have become exactly that.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {highlights.map((h) => (
              <div key={h.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-card">
                  <h.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-ink">{h.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-display text-2xl font-600">{value}</p>
      <p className="mt-1 text-[11px] leading-tight text-brand-100">{label}</p>
    </div>
  );
}
