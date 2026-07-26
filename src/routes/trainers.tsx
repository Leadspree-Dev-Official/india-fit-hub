import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Award } from "lucide-react";
import trainerMale from "@/assets/trainer-male.jpg";
import trainerFemale from "@/assets/trainer-female.jpg";
import trainerStrength from "@/assets/trainer-strength.jpg";

export const Route = createFileRoute("/trainers")({
  head: () => ({
    meta: [
      { title: "Trainers | Vajra Fitness" },
      { name: "description", content: "Meet the Vajra Fitness coaching team — elite strength, conditioning, mobility, and nutrition experts." },
      { property: "og:title", content: "Trainers | Vajra Fitness" },
      { property: "og:description", content: "Our team of elite coaches is here to guide your strength journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Trainers,
});

const trainers = [
  {
    name: "Arjun Varma",
    role: "Head Strength Coach",
    image: trainerMale,
    bio: "Former national powerlifting medalist with 10+ years of coaching. Arjun specializes in structural barbell work, peaking for competition, and building bulletproof technique.",
    credentials: ["NSCA-CSCS", "National Powerlifting Medalist"],
  },
  {
    name: "Rhea Sharma",
    role: "Mobility & Conditioning Lead",
    image: trainerFemale,
    bio: "Certified sports physiotherapist and HIIT specialist. Rhea blends high-intensity conditioning with mobility science to keep members strong, resilient, and pain-free.",
    credentials: ["MSc Sports Physio", "CrossFit L2"],
  },
  {
    name: "Ananya Rao",
    role: "Functional Strength Coach",
    image: trainerStrength,
    bio: "Kettlebell and functional movement expert. Ananya designs programs that translate gym strength into real-world performance, from sprinting to lifting heavy luggage.",
    credentials: ["RKC Kettlebell", "Precision Nutrition L1"],
  },
];

function Trainers() {
  return (
    <>
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="section-subheading mb-2 block">The Coaches</span>
          <h1 className="section-heading mb-6">Architects of Strength</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Our coaches are athletes first, teachers always. They bring national-level experience, advanced certifications, and a deep respect for every member&apos;s journey.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer) => (
            <TrainerCard key={trainer.name} trainer={trainer} />
          ))}
        </div>
      </section>

      <section className="bg-card py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="section-subheading mb-2 block">Join the Team</span>
          <h2 className="section-heading mb-6">Are You an Elite Coach?</h2>
          <p className="mb-8 text-muted-foreground">
            We are always looking for passionate coaches who believe in our values. If you are ready to shape the future of Indian fitness, we want to hear from you.
          </p>
          <a
            href="mailto:careers@vajrafitness.in"
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Apply to Coach
          </a>
        </div>
      </section>
    </>
  );
}

function TrainerCard({ trainer }: { trainer: (typeof trainers)[0] }) {
  return (
    <div className="group card-surface overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={trainer.image}
          alt={trainer.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          width={800}
          height={1000}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
      </div>
      <div className="p-6">
        <h3 className="font-display text-3xl uppercase tracking-tight text-foreground">{trainer.name}</h3>
        <p className="mb-3 text-sm font-semibold text-primary">{trainer.role}</p>
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{trainer.bio}</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {trainer.credentials.map((cred) => (
            <span
              key={cred}
              className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-secondary-foreground"
            >
              <Award className="h-3 w-3 text-primary" />
              {cred}
            </span>
          ))}
        </div>
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <Instagram className="h-4 w-4" />
          Follow
        </a>
      </div>
    </div>
  );
}
