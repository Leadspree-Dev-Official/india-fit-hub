import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "Class Schedule | Vajra Fitness" },
      { name: "description", content: "View the Vajra Fitness weekly class schedule. Strength, conditioning, yoga, and recovery sessions across Mumbai, Bengaluru, and Hyderabad." },
      { property: "og:title", content: "Class Schedule | Vajra Fitness" },
      { property: "og:description", content: "Plan your week with our full class timetable." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Schedule,
});

const schedule = [
  {
    day: "Monday",
    classes: [
      { time: "06:00 AM", name: "Steel & Iron", trainer: "Arjun", duration: "60 min" },
      { time: "08:00 AM", name: "Power Yoga", trainer: "Rhea", duration: "45 min" },
      { time: "06:00 PM", name: "Metabolic Peak", trainer: "Ananya", duration: "45 min" },
      { time: "08:00 PM", name: "Mobility Lab", trainer: "Rhea", duration: "45 min" },
    ],
  },
  {
    day: "Tuesday",
    classes: [
      { time: "06:00 AM", name: "Core Unlocked", trainer: "Ananya", duration: "45 min" },
      { time: "07:30 AM", name: "Olympic Foundations", trainer: "Arjun", duration: "60 min" },
      { time: "06:00 PM", name: "HIIT Engine", trainer: "Rhea", duration: "45 min" },
      { time: "08:00 PM", name: "Recovery Flow", trainer: "Ananya", duration: "45 min" },
    ],
  },
  {
    day: "Wednesday",
    classes: [
      { time: "06:00 AM", name: "Vajra Flow", trainer: "Arjun", duration: "60 min" },
      { time: "08:00 AM", name: "Conditioning", trainer: "Rhea", duration: "45 min" },
      { time: "06:00 PM", name: "Strength Endurance", trainer: "Arjun", duration: "60 min" },
      { time: "08:00 PM", name: "Yin Yoga", trainer: "Ananya", duration: "60 min" },
    ],
  },
  {
    day: "Thursday",
    classes: [
      { time: "06:00 AM", name: "Sprint Lab", trainer: "Rhea", duration: "45 min" },
      { time: "07:30 AM", name: "Powerlifting", trainer: "Arjun", duration: "90 min" },
      { time: "06:00 PM", name: "Combat Conditioning", trainer: "Ananya", duration: "60 min" },
      { time: "08:00 PM", name: "Foam & Stretch", trainer: "Rhea", duration: "45 min" },
    ],
  },
  {
    day: "Friday",
    classes: [
      { time: "06:00 AM", name: "Full Body Strength", trainer: "Arjun", duration: "60 min" },
      { time: "08:00 AM", name: "MetCon 45", trainer: "Ananya", duration: "45 min" },
      { time: "06:00 PM", name: "Barbell Club", trainer: "Arjun", duration: "90 min" },
      { time: "08:00 PM", name: "Breathwork & Mobility", trainer: "Rhea", duration: "45 min" },
    ],
  },
  {
    day: "Saturday",
    classes: [
      { time: "07:00 AM", name: "Community WOD", trainer: "Ananya", duration: "60 min" },
      { time: "09:00 AM", name: "Strength Camp", trainer: "Arjun", duration: "90 min" },
      { time: "11:00 AM", name: "Yoga & Recovery", trainer: "Rhea", duration: "60 min" },
    ],
  },
  {
    day: "Sunday",
    classes: [
      { time: "08:00 AM", name: "Open Gym", trainer: "Coach", duration: "All day" },
      { time: "10:00 AM", name: "Mobility & Breath", trainer: "Rhea", duration: "60 min" },
    ],
  },
];

function Schedule() {
  return (
    <>
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="section-subheading mb-2 block">Schedule</span>
          <h1 className="section-heading mb-6">Weekly Rhythm</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Plan your training week with strength, conditioning, recovery, and mobility sessions designed to work together.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-8 lg:grid-cols-7">
          {schedule.map((day) => (
            <div key={day.day} className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-4">
                <h2 className="font-display text-3xl uppercase tracking-tight text-foreground">{day.day}</h2>
                <div className="h-px flex-1 bg-border/50" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {day.classes.map((cls) => (
                  <div
                    key={`${day.day}-${cls.name}-${cls.time}`}
                    className="card-surface p-5 transition-colors hover:border-primary/30"
                  >
                    <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
                      {cls.time}
                    </div>
                    <h3 className="mb-1 font-display text-xl uppercase tracking-tight text-foreground">
                      {cls.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {cls.trainer} &middot; {cls.duration}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="section-heading mb-6">Book a Class</h2>
          <p className="mb-8 text-muted-foreground">
            Members can reserve spots via the front desk or our member app. Drop-ins are welcome for select classes with a day pass.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Reserve Your Spot
          </Link>
        </div>
      </section>
    </>
  );
}
