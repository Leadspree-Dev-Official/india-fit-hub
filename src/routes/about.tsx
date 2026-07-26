import { createFileRoute } from "@tanstack/react-router";
import { Dumbbell, Users, Shield, Trophy } from "lucide-react";
import facilityImage from "@/assets/facility.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Vajra Fitness | Modern Indian Gym" },
      { name: "description", content: "Learn about Vajra Fitness — our story, mission, and values. We are building India's most disciplined fitness community." },
      { property: "og:title", content: "About Vajra Fitness | Modern Indian Gym" },
      { property: "og:description", content: "Our story, mission, and values. Built on discipline, community, and relentless progress." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={facilityImage}
            alt="Modern Vajra Fitness gym interior with city skyline view"
            className="h-full w-full object-cover"
            width={1600}
            height={900}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
          <span className="section-subheading mb-2 block">Our Story</span>
          <h1 className="section-heading max-w-3xl">
            Building a New Standard for Indian Fitness
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24">
        <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
          <p>
            Vajra Fitness was born from a simple belief: that the modern Indian athlete deserves a space as serious as their ambition. We merged the raw, unrelenting spirit of traditional Indian physical culture with cutting-edge training science and world-class facilities.
          </p>
          <p>
            From our first flagship in Mumbai to our newest locations in Bengaluru and Hyderabad, every square foot is designed to remove distractions and amplify focus. No gimmicks. No shortcuts. Just discipline, community, and results.
          </p>
          <p>
            Our coaching team is made up of national-level athletes, certified physiotherapists, and nutritionists who understand the Indian body, diet, and lifestyle. We don’t just train you; we teach you how to build a life around strength.
          </p>
        </div>
      </section>

      <section className="bg-card py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <span className="section-subheading mb-2 block">Values</span>
            <h2 className="section-heading">What We Stand For</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <ValueCard
              icon={<Shield className="h-7 w-7" />}
              title="Discipline"
              description="Consistency beats intensity. We build systems that make showing up automatic."
            />
            <ValueCard
              icon={<Trophy className="h-7 w-7" />}
              title="Excellence"
              description="From coaching to equipment, every detail is held to an elite standard."
            />
            <ValueCard
              icon={<Users className="h-7 w-7" />}
              title="Community"
              description="Strength multiplies when it is shared. We train together and rise together."
            />
            <ValueCard
              icon={<Dumbbell className="h-7 w-7" />}
              title="Progress"
              description="Data-driven programming, regular assessments, and honest feedback."
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="section-subheading mb-2 block">By the Numbers</span>
            <h2 className="section-heading mb-8">A Growing Movement</h2>
            <p className="mb-8 text-muted-foreground">
              We measure success by the progress of our members, not just the size of our facilities. Here is where we stand today.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="card-surface p-6">
                <div className="font-display text-4xl text-foreground">3</div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Cities</div>
              </div>
              <div className="card-surface p-6">
                <div className="font-display text-4xl text-foreground">20+</div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Elite Coaches</div>
              </div>
              <div className="card-surface p-6">
                <div className="font-display text-4xl text-foreground">1,200+</div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Members</div>
              </div>
              <div className="card-surface p-6">
                <div className="font-display text-4xl text-foreground">18</div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Daily Classes</div>
              </div>
            </div>
          </div>
          <div className="card-surface overflow-hidden">
            <img
              src={facilityImage}
              alt="Vajra Fitness training floor"
              className="h-full w-full object-cover"
              loading="lazy"
              width={1600}
              height={900}
            />
          </div>
        </div>
      </section>
    </>
  );
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="card-surface p-8">
      <div className="mb-4 inline-flex rounded-md bg-primary/10 p-3 text-primary">
        {icon}
      </div>
      <h3 className="mb-3 font-display text-2xl uppercase tracking-tight text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
