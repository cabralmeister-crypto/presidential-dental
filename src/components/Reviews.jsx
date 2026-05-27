import { motion } from "framer-motion";
import { Star, Quote, ArrowRight } from "lucide-react";
import { reviews, practice } from "../data";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-white py-24">
      <div className="mx-auto max-w-7xl container-px">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
            Loved by Chicago
          </p>
          <h2 className="mt-3 font-display text-4xl font-600 tracking-tight text-ink sm:text-5xl">
            {practice.reviewCount} reviews. One very happy neighborhood.
          </h2>
          <div className="mt-5 inline-flex items-center gap-2">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.round(practice.rating)
                      ? "fill-gold-400 text-gold-400"
                      : "fill-brand-100 text-brand-100"
                  }`}
                />
              ))}
            </span>
            <span className="font-semibold text-ink">{practice.rating} / 5</span>
            <span className="text-ink/50">average rating</span>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col rounded-2xl border border-brand-100 bg-brand-50/40 p-8"
            >
              <Quote className="h-9 w-9 text-brand-200" />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink/80">
                {r.text}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-base font-semibold text-white">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{r.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="flex">
                      {Array.from({ length: r.stars }).map((_, j) => (
                        <Star
                          key={j}
                          className="h-3.5 w-3.5 fill-gold-400 text-gold-400"
                        />
                      ))}
                    </span>
                    {r.meta && (
                      <span className="text-xs text-ink/40">{r.meta}</span>
                    )}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={practice.reviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
          >
            Read all {practice.reviewCount} reviews
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
