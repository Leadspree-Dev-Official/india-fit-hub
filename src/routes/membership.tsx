import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership | Vajra Fitness" },
      { name: "description", content: "Choose a Vajra Fitness membership plan. Foundation, Athlete, and Elite tiers with full access to gym, classes, and recovery." },
      { property: "og:title", content: "Membership | Vajra Fitness" },
      { property: "og:description", content: "Flexible membership plans designed for every level of commitment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Membership,
});

const plans = [
  {
    name: "Foundation",
    price: "₹2,499",
    period: "per month",
    description: "Perfect for those starting their strength journey or training independently.",
    features: [
      { label: "Full gym access", included: true },
      { label: "Locker & showers", included: true },
      { label: "2 group classes / week", included: true },
      { label: "Digital workout log", included: true },
      { label: "Personal training", included: false },
      { label: "Recovery suite", included: false },
    ],
    cta: "Select Foundation",
    featured: false,
  },
  {
    name: "Athlete",
    price: "₹4,999",
    period: "per month",
    description: "Our most popular plan for members who want structure, coaching, and community.",
    features: [
      { label: "Unlimited group classes", included: true },
      { label: "Personalized macro plan", included: true },
      { label: "Recovery suite access", included: true },
      { label: "Monthly body scan", included: true },
      { label: "1 PT session / month", included: true },
      { label: "Guest passes", included: false },
    ],
    cta: "Start Training",
    featured: true,
  },
  {
    name: "Elite",
    price: "₹8,999",
    period: "per month",
    description: "The ultimate experience for serious athletes and busy professionals.",
    features: [
      { label: "Weekly 1-on-1 coaching", included: true },
      { label: "Physiotherapy sessions", included: true },
      { label: "Private training pod", included: true },
      { label: "Complimentary guest passes", included: true },
      { label: "Nutrition coaching", included: true },
      { label: "Priority class booking", included: true },
    ],
    cta: "Inquire Now",
    featured: false,
  },
];

const addOns = [
  { name: "Personal Training Pack", price: "₹6,000 / 4 sessions" },
  { name: "Nutrition Plan", price: "₹3,500 / month" },
  { name: "Recovery Session", price: "₹1,500 / session" },
  { name: "Drop-in Day Pass", price: "₹800 / day" },
];

function Membership() {
  return (
    <>
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="section-subheading mb-2 block">Membership</span>
          <h1 className="section-heading mb-6">Choose Your Commitment</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            No hidden fees. No long-term contracts. Just clear plans that match your goals and your lifestyle.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border p-8 ${
                plan.featured ? "border-primary bg-primary/5 shadow-2xl shadow-primary/10" : "border-border bg-card"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-3xl uppercase tracking-tight text-foreground">{plan.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-6 mb-8 flex items-baseline gap-1">
                <span className="font-display text-5xl text-foreground">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="mb-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature.label} className="flex items-center gap-3 text-sm">
                    {feature.included ? (
                      <Check className="h-4 w-4 shrink-0 text-primary" />
                    ) : (
                      <X className="h-4 w-4 shrink-0 text-muted-foreground/50" />
                    )}
                    <span className={feature.included ? "text-foreground" : "text-muted-foreground/60"}>
                      {feature.label}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-auto inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold uppercase tracking-widest transition-colors ${
                  plan.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border bg-background text-foreground hover:bg-accent"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <span className="section-subheading mb-2 block">Add-ons</span>
            <h2 className="section-heading">Customize Your Experience</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addOns.map((addon) => (
              <div key={addon.name} className="card-surface p-6">
                <h3 className="mb-2 font-display text-xl uppercase tracking-tight text-foreground">{addon.name}</h3>
                <p className="text-sm font-semibold text-primary">{addon.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="section-heading mb-6">Corporate & Group Plans</h2>
        <p className="mb-8 text-muted-foreground">
          Looking for a wellness partner for your company or team? We offer corporate packages, group training, and event-based bootcamps.
        </p>
        <a
          href="mailto:corporate@vajrafitness.in"
          className="inline-flex items-center justify-center rounded-md border border-border bg-card px-8 py-4 text-sm font-semibold uppercase tracking-widest text-foreground transition-colors hover:bg-accent"
        >
          Talk to Our Team
        </a>
      </section>
    </>
  );
}
