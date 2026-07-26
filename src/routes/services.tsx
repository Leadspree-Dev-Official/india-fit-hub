import { createFileRoute } from "@tanstack/react-router";
import { Dumbbell, Flame, HeartPulse, Swords, Utensils, Activity, Bike, Droplets } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Vajra Fitness" },
      { name: "description", content: "Explore Vajra Fitness services: strength, conditioning, mobility, recovery, nutrition, and personal training." },
      { property: "og:title", content: "Services | Vajra Fitness" },
      { property: "og:description", content: "Premium training services designed for strength, conditioning, and long-term athletic health." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const services = [
  {
    icon: <Dumbbell className="h-7 w-7" />,
    title: "Strength & Power",
    description: "Progressive barbell, dumbbell, and machine-based programming for hypertrophy, maximal strength, and power development.",
  },
  {
    icon: <Flame className="h-7 w-7" />,
    title: "Metabolic Conditioning",
    description: "High-intensity circuits, sprint work, and metabolic finishers to build an unstoppable engine.",
  },
  {
    icon: <Swords className="h-7 w-7" />,
    title: "Combat Conditioning",
    description: "Strike drills, footwork, and fight-specific conditioning inspired by modern martial arts and traditional Indian wrestling.",
  },
  {
    icon: <HeartPulse className="h-7 w-7" />,
    title: "Mobility & Yoga",
    description: "Targeted mobility flows, yoga sessions, and soft-tissue work to improve range of motion and prevent injury.",
  },
  {
    icon: <Bike className="h-7 w-7" />,
    title: "Endurance Lab",
    description: "Treadmill, rower, assault bike, and ski-erg protocols for aerobic base building and interval training.",
  },
  {
    icon: <Utensils className="h-7 w-7" />,
    title: "Nutrition Coaching",
    description: "Personalized meal plans that respect Indian cuisine, macro targets, and your training schedule.",
  },
  {
    icon: <Droplets className="h-7 w-7" />,
    title: "Recovery Suite",
    description: "Cryotherapy, infrared sauna, compression therapy, and guided cooldowns to speed up recovery.",
  },
  {
    icon: <Activity className="h-7 w-7" />,
    title: "Personal Training",
    description: "One-on-one coaching with a dedicated program tailored to your goals, schedule, and movement history.",
  },
];

function Services() {
  return (
    <>
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="section-subheading mb-2 block">Services</span>
          <h1 className="section-heading mb-6">Training That Covers Every Layer</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            From the first rep to final recovery, our services are designed to support every phase of your athletic journey.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="group card-surface p-8 transition-colors hover:border-primary/30">
              <div className="mb-5 inline-flex rounded-md bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {service.icon}
              </div>
              <h3 className="mb-3 font-display text-2xl uppercase tracking-tight text-foreground">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="section-subheading mb-2 block">Methodology</span>
              <h2 className="section-heading mb-6">The Vajra Protocol</h2>
              <div className="space-y-6 text-muted-foreground">
                <p>
                  Our methodology is built on four pillars: assessment, adaptation, intensity, and recovery. Every member begins with a detailed movement screen and body composition analysis.
                </p>
                <p>
                  From there, our coaches build a personalized roadmap that evolves with you. We track progress weekly, adjust programming monthly, and celebrate milestones publicly because accountability is fuel.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-surface p-6 text-center">
                <div className="font-display text-5xl text-primary">01</div>
                <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-foreground">Assess</div>
              </div>
              <div className="card-surface p-6 text-center">
                <div className="font-display text-5xl text-primary">02</div>
                <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-foreground">Adapt</div>
              </div>
              <div className="card-surface p-6 text-center">
                <div className="font-display text-5xl text-primary">03</div>
                <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-foreground">Train</div>
              </div>
              <div className="card-surface p-6 text-center">
                <div className="font-display text-5xl text-primary">04</div>
                <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-foreground">Recover</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
