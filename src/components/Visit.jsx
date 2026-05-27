import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import { practice } from "../data";

export default function Visit() {
  const [sent, setSent] = useState(false);
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section id="visit" className="bg-ink py-24 text-white">
      <div className="mx-auto max-w-7xl container-px">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
            Visit us
          </p>
          <h2 className="mt-3 font-display text-4xl font-600 tracking-tight sm:text-5xl">
            Ready to book? We'd love to meet you.
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Request an appointment below or call us directly — we usually respond
            the same day.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          {/* Booking form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-white p-8 text-ink shadow-soft sm:p-10"
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle2 className="h-16 w-16 text-brand-600" />
                <h3 className="mt-4 font-display text-2xl font-600">
                  Request received!
                </h3>
                <p className="mt-2 max-w-sm text-ink/60">
                  Thanks — our front desk will reach out shortly to confirm your
                  appointment. (Demo form: no data is actually sent.)
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm font-semibold text-brand-600 hover:underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <h3 className="font-display text-2xl font-600">
                  Request an appointment
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="First name" name="first" required />
                  <Field label="Last name" name="last" required />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Phone" name="phone" type="tel" required />
                  <Field label="Email" name="email" type="email" />
                </div>
                <div>
                  <Label>What do you need?</Label>
                  <select className="w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200">
                    <option>New patient checkup & cleaning</option>
                    <option>Cosmetic consult (veneers, whitening)</option>
                    <option>Dental implants</option>
                    <option>Dentures</option>
                    <option>I'm in pain — emergency visit</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div>
                  <Label>Anything we should know? (optional)</Label>
                  <textarea
                    rows={3}
                    className="w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                    placeholder="Preferred days/times, concerns, etc."
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-4 font-semibold text-white transition-colors hover:bg-brand-700"
                >
                  <Send className="h-5 w-5" /> Request Appointment
                </button>
                <p className="text-center text-xs text-ink/40">
                  We'll never share your information. Reply STOP to opt out of texts.
                </p>
              </form>
            )}
          </motion.div>

          {/* Info + map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <InfoCard icon={Phone} label="Call us" href={practice.phoneHref}>
              {practice.phone}
            </InfoCard>
            <InfoCard icon={Mail} label="Email" href={`mailto:${practice.email}`}>
              {practice.email}
            </InfoCard>
            <InfoCard
              icon={MapPin}
              label="Find us"
              href={practice.mapsHref}
              external
            >
              {practice.address.street}, {practice.address.city},{" "}
              {practice.address.state} {practice.address.zip}
            </InfoCard>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-2 text-brand-300">
                <Clock className="h-5 w-5" />
                <span className="font-semibold">Office hours</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {practice.hours.map((h) => {
                  const isToday = h.day === today;
                  return (
                    <li
                      key={h.day}
                      className={`flex items-center justify-between rounded-lg px-3 py-1.5 ${
                        isToday ? "bg-brand-600/30 font-semibold" : ""
                      }`}
                    >
                      <span className={isToday ? "text-white" : "text-white/70"}>
                        {h.day}
                        {isToday && (
                          <span className="ml-2 text-[10px] uppercase tracking-wide text-brand-300">
                            Today
                          </span>
                        )}
                      </span>
                      <span
                        className={
                          h.time === "Closed"
                            ? "text-white/40"
                            : "text-white/90"
                        }
                      >
                        {h.time}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }) {
  return (
    <div>
      <Label>
        {label} {required && <span className="text-brand-500">*</span>}
      </Label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
      />
    </div>
  );
}

function Label({ children }) {
  return (
    <label className="mb-1.5 block text-sm font-medium text-ink/70">
      {children}
    </label>
  );
}

function InfoCard({ icon: Icon, label, href, external, children }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-wide text-brand-300">{label}</p>
        <p className="font-semibold text-white">{children}</p>
      </div>
    </a>
  );
}
