import { motion } from "framer-motion";
import { Phone, Star, MapPin, CalendarCheck } from "lucide-react";
import { practice } from "../data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 pb-24 pt-36 text-white"
    >
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />
      <Grid />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 container-px lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
              ))}
            </span>
            <span className="text-white/90">
              {practice.rating} · {practice.reviewCount} patient reviews
            </span>
          </div>

          <h1 className="font-display text-5xl font-600 leading-[1.05] tracking-tight text-balance sm:text-6xl">
            A dentist your whole family will{" "}
            <span className="text-gold-400">actually look forward to.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100">
            {practice.tagline} From routine cleanings to full smile makeovers,
            Dr. Michalak and our team deliver comfortable, modern care in Chicago's
            West Loop.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#visit"
              className="flex items-center gap-2 rounded-full bg-white px-7 py-4 text-base font-semibold text-brand-700 shadow-soft transition-transform hover:scale-105"
            >
              <CalendarCheck className="h-5 w-5" /> Book Your Visit
            </a>
            <a
              href={practice.phoneHref}
              className="flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
            >
              <Phone className="h-5 w-5" /> {practice.phone}
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-brand-100">
            <MapPin className="h-4 w-4" />
            {practice.address.street}, {practice.address.city} ·{" "}
            {practice.address.neighborhood}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative hidden lg:block"
        >
          <SmileCard />
        </motion.div>
      </div>

      {/* wave divider */}
      <div className="absolute inset-x-0 bottom-0 leading-[0]">
        <svg viewBox="0 0 1440 100" className="w-full" preserveAspectRatio="none">
          <path
            d="M0,40 C360,100 1080,0 1440,50 L1440,100 L0,100 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}

function SmileCard() {
  return (
    <div className="relative mx-auto max-w-md animate-float">
      <div className="rounded-[2rem] bg-white/10 p-2 shadow-soft backdrop-blur-xl ring-1 ring-white/20">
        <div className="rounded-[1.6rem] bg-gradient-to-br from-white to-brand-50 p-8 text-ink">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-brand-600">Next available</p>
              <p className="font-display text-2xl font-600">Tomorrow, 9:00 AM</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white">
              <CalendarCheck className="h-6 w-6" />
            </div>
          </div>
          <div className="my-6 h-px bg-brand-100" />
          <div className="space-y-3">
            {[
              ["New patient exam", "Most insurance accepted"],
              ["Gentle cleaning", "Digital X-rays included"],
              ["Same-day emergencies", "We keep room for you"],
            ].map(([t, s]) => (
              <div key={t} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  ✓
                </span>
                <div>
                  <p className="text-sm font-semibold">{t}</p>
                  <p className="text-xs text-ink/60">{s}</p>
                </div>
              </div>
            ))}
          </div>
          <a
            href="#visit"
            className="mt-6 block rounded-xl bg-brand-600 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Request this appointment
          </a>
        </div>
      </div>
    </div>
  );
}

function Grid() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
      aria-hidden
    >
      <defs>
        <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 40V0H40" fill="none" stroke="white" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)" />
    </svg>
  );
}
