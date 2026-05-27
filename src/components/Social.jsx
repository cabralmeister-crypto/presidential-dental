import { motion } from "framer-motion";
import { Heart, Camera } from "lucide-react";
import { Instagram, Facebook } from "./BrandIcons";
import { practice } from "../data";

// Instagram-style tiles rendered as gradients (no external images) so the
// demo looks polished offline. On launch these become the practice's real posts.
const posts = [
  { grad: "from-brand-500 to-brand-700", caption: "Brand-new smile reveal ✨", likes: 142 },
  { grad: "from-gold-400 to-gold-600", caption: "Meet Dr. Michalak 👋", likes: 98 },
  { grad: "from-brand-400 to-brand-600", caption: "Tip Tuesday: flossing 101", likes: 73 },
  { grad: "from-brand-700 to-brand-950", caption: "Behind the scenes in the West Loop", likes: 121 },
  { grad: "from-gold-500 to-brand-600", caption: "Patient love 💙", likes: 205 },
  { grad: "from-brand-600 to-brand-800", caption: "Same-day emergency? We've got you", likes: 64 },
];

export default function Social() {
  return (
    <section className="relative overflow-hidden bg-brand-50/60 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 container-px lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            Stay connected
          </p>
          <h2 className="mt-3 font-display text-4xl font-600 tracking-tight text-ink sm:text-5xl">
            Follow the smiles on social
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/60">
            See real patient transformations, dental tips, and what's happening at
            the practice. Tag us in your new-smile selfie!
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] px-6 py-4 font-semibold text-white shadow-soft transition-transform hover:scale-105"
            >
              <Instagram className="h-6 w-6" />
              <div className="text-left leading-tight">
                <span className="block text-xs opacity-80">Follow us on</span>
                <span className="block">Instagram</span>
              </div>
            </a>
            <a
              href={practice.facebook}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-[#1877f2] px-6 py-4 font-semibold text-white shadow-soft transition-transform hover:scale-105"
            >
              <Facebook className="h-6 w-6" />
              <div className="text-left leading-tight">
                <span className="block text-xs opacity-80">Like us on</span>
                <span className="block">Facebook</span>
              </div>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2 rounded-xl border border-dashed border-brand-300 bg-white/60 px-4 py-3 text-sm text-ink/60">
            <Camera className="h-4 w-4 text-brand-500" />
            Demo note: this feed updates automatically once we connect the
            practice's accounts.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {posts.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`group relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br ${p.grad} shadow-card`}
            >
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-xs font-medium text-white">{p.caption}</p>
              </div>
              <div className="absolute right-3 top-3 flex items-center gap-1 text-xs font-medium text-white/90">
                <Heart className="h-3.5 w-3.5 fill-white/90" /> {p.likes}
              </div>
              <Instagram className="absolute bottom-3 left-3 h-4 w-4 text-white/80" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
