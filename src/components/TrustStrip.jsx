import { ShieldCheck, CreditCard, CalendarClock, Train } from "lucide-react";

const items = [
  { icon: ShieldCheck, label: "Most PPO insurance accepted" },
  { icon: CalendarClock, label: "Same-day emergency visits" },
  { icon: CreditCard, label: "Transparent, upfront pricing" },
  { icon: Train, label: "West Loop · steps from the train" },
];

export default function TrustStrip() {
  return (
    <section className="bg-white">
      <div className="mx-auto -mt-2 max-w-7xl container-px">
        <div className="grid gap-4 rounded-2xl border border-brand-100 bg-white p-6 shadow-card sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.label} className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <it.icon className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-ink/80">{it.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
