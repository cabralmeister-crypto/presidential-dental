import { motion } from "framer-motion";
import {
  Sparkles,
  Anchor,
  ScanLine,
  Smile,
  ShieldCheck,
  Wrench,
  Siren,
  Stethoscope,
} from "lucide-react";
import { services } from "../data";

const icons = {
  Sparkles,
  Anchor,
  ScanLine,
  Smile,
  ShieldCheck,
  Wrench,
  Siren,
  Stethoscope,
};

export default function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="mx-auto max-w-7xl container-px">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            What we do
          </p>
          <h2 className="mt-3 font-display text-4xl font-600 tracking-tight text-ink sm:text-5xl">
            Complete care, all under one roof
          </h2>
          <p className="mt-4 text-lg text-ink/60">
            From your six-month checkup to a brand-new smile, you'll never need to
            be referred across town.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = icons[s.icon] || Sparkles;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group rounded-2xl border border-brand-100 bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-xl font-600 text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
