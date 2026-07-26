import { createFileRoute, Link } from "@tanstack/react-router";
import { Dumbbell, Flame, HeartPulse, Clock, Users, MapPin, ArrowRight } from "lucide-react";
import heroGym from "@/assets/hero-gym.jpg";
import trainerMale from "@/assets/trainer-male.jpg";
import trainerFemale from "@/assets/trainer-female.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vajra Fitness | Modern Indian Gym" },
      { name: "description", content: "Join Vajra Fitness — India's modern gym for strength, conditioning, and recovery. Premium coaches, world-class equipment, and a community built on discipline." },
      { property: "og:title", content: "Vajra Fitness | Modern Indian Gym" },
      { property: "og:description", content: "Forged in India. Built for strength. Premium training across Mumbai, Bengaluru, and Hyderabad." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroGym}
            alt="Indian athlete performing a heavy deadlift in a modern gym"
            className="h-full w-full object-cover"
            width={1920}
            height={1088}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <span className="section-subheading mb-4 inline-block">Est. 2024 — India</span>
          <h1 className="section-heading mb-6 text-foreground">
            Forged in India.
            <br />
            <span className="text-primary">Built for Strength.</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A modern gym experience rooted in discipline, community, and the relentless pursuit of progress. Train with elite coaches and a tribe that never quits.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/membership"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
            >
              View Memberships
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-md border border-border bg-background/50 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-foreground backdrop-blur-sm transition-colors hover:bg-accent"
            >
              Book a Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/50 bg-card">
        <div className="mx-auto grid max-w-7xl divide-y divide-border/50 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          <Stat label="Training Space" value="12,000 sqft" />
          <Stat label="Expert Coaches" value="20+" />
          <Stat label="Operating Hours" value="5:00 AM – 11:00 PM" />
          <Stat label="Active Members" value="1,200+" />
        </div>
      </section>

      {/* Services Teaser */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="section-subheading mb-2 block">What We Do</span>
            <h2 className="section-heading">Programs Built for Results</h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:text-primary/80"
          >
            Explore all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <ServiceCard
            icon={<Dumbbell className="h-8 w-8" />}
            title="Strength & Power"
            description="Progressive overload programs, Olympic lifting, and powerlifting under certified coaches."
          />
          <ServiceCard
            icon={<Flame className="h-8 w-8" />}
            title="Conditioning"
            description="HIIT, metabolic circuits, and functional training designed to build engine and endurance."
          />
          <ServiceCard
            icon={<HeartPulse className="h-8 w-8" />}
            title="Recovery & Mobility"
            description="Yoga, physiotherapy, cryotherapy, and mobility work to keep you training longer."
          />
        </div>
      </section>

      {/* Trainers Preview */}
      <section className="bg-card py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="section-subheading mb-2 block">The Coaches</span>
              <h2 className="section-heading">Architects of Strength</h2>
            </div>
            <Link
              to="/trainers"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:text-primary/80"
            >
              Meet the team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <TrainerCard
              image={trainerMale}
              name="Arjun Varma"
              role="Head Strength Coach"
              description="Former national powerlifting medalist. Specializes in structural strength and technical barbell work."
            />
            <TrainerCard
              image={trainerFemale}
              name="Rhea Sharma"
              role="Mobility & Conditioning Lead"
              description="Certified sports physiotherapist. Blends HIIT with injury prevention and recovery."
            />
          </div>
        </div>
      </section>

      {/* Membership Preview */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 text-center">
          <span className="section-subheading mb-2 block">Membership</span>
          <h2 className="section-heading">Choose Your Tier</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Flexible plans designed for every level of commitment. All memberships include full gym access and community events.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <PlanCard
            name="Foundation"
            price="₹2,499"
            period="/month"
            features={["Full gym access", "Locker & showers", "2 group classes / week", "Digital workout log"]}
            cta="Select Plan"
          />
          <PlanCard
            name="Athlete"
            price="₹4,999"
            period="/month"
            featured
            features={["Unlimited group classes", "Personalized macro plan", "Recovery suite access", "Monthly body composition scan"]}
            cta="Start Training"
          />
          <PlanCard
            name="Elite"
            price="₹8,999"
            period="/month"
            features={["Weekly 1-on-1 coaching", "Physiotherapy sessions", "Private training pod access", "Guest passes (2/month)"]}
            cta="Inquire Now"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <span className="section-subheading mb-2 block">Community</span>
            <h2 className="section-heading">What Our Members Say</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <blockquote className="card-surface p-8">
              <p className="mb-6 text-lg leading-relaxed text-foreground">
                “The energy here is unmatched. The coaches treat your goals like their own, and the community keeps you accountable.”
              </p>
              <footer className="text-sm font-semibold text-primary">— Karan Mehta, Mumbai</footer>
            </blockquote>
            <blockquote className="card-surface p-8">
              <p className="mb-6 text-lg leading-relaxed text-foreground">
                “Finally a gym that feels modern and Indian at the same time. The recovery suite alone is worth the membership.”
              </p>
              <footer className="text-sm font-semibold text-primary">— Priya Nair, Bengaluru</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <h2 className="section-heading mb-6">Ready to Become Unbreakable?</h2>
          <p className="mb-10 text-lg text-muted-foreground">
            Visit any of our locations for a complimentary assessment and tour. Your first step is the only one that matters.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-10 py-5 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Claim Your Free Session <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 p-8 text-center">
      <span className="font-display text-4xl text-foreground">{value}</span>
      <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group card-surface p-8 transition-colors hover:border-primary/30">
      <div className="mb-6 inline-flex rounded-md bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {icon}
      </div>
      <h3 className="mb-3 font-display text-2xl uppercase tracking-tight text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}

function TrainerCard({ image, name, role, description }: { image: string; name: string; role: string; description: string }) {
  return (
    <div className="group card-surface overflow-hidden">
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          width={800}
          height={1000}
        />
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl uppercase tracking-tight text-foreground">{name}</h3>
        <p className="mb-3 text-sm font-semibold text-primary">{role}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

function PlanCard({
  name,
  price,
  period,
  features,
  cta,
  featured,
}: {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  featured?: boolean;
}) {
  return (
    <div className={`relative flex flex-col rounded-xl border p-8 ${featured ? "border-primary bg-primary/5" : "border-border bg-card"}`}>
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
          Most Popular
        </span>
      )}
      <h3 className="font-display text-3xl uppercase tracking-tight text-foreground">{name}</h3>
      <div className="mt-4 mb-6 flex items-baseline gap-1">
        <span className="font-display text-5xl text-foreground">{price}</span>
        <span className="text-sm text-muted-foreground">{period}</span>
      </div>
      <ul className="mb-8 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {feature}
          </li>
        ))}
      </ul>
      <Link
        to="/contact"
        className={`mt-auto inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold uppercase tracking-widest transition-colors ${
          featured
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "border border-border bg-background text-foreground hover:bg-accent"
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}
