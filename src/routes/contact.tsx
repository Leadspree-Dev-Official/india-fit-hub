import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import facilityImage from "@/assets/facility.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Vajra Fitness" },
      { name: "description", content: "Get in touch with Vajra Fitness. Book a free tour, ask about memberships, or find your nearest location." },
      { property: "og:title", content: "Contact | Vajra Fitness" },
      { property: "og:description", content: "Visit us in Mumbai, Bengaluru, or Hyderabad. Book a free tour today." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const locations = [
  {
    city: "Mumbai",
    address: "Plot 24, Lower Parel Innovation District, Mumbai, Maharashtra 400013",
    phone: "+91 22 4930 2000",
  },
  {
    city: "Bengaluru",
    address: "12th Main, Indiranagar, Bengaluru, Karnataka 560038",
    phone: "+91 80 4930 2000",
  },
  {
    city: "Hyderabad",
    address: "Hitech City Main Road, Hyderabad, Telangana 500081",
    phone: "+91 40 4930 2000",
  },
];

function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 1000);
  };

  return (
    <>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={facilityImage}
            alt="Vajra Fitness facility interior"
            className="h-full w-full object-cover"
            width={1600}
            height={900}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
          <span className="section-subheading mb-2 block">Get in Touch</span>
          <h1 className="section-heading max-w-3xl">Start Your Journey Today</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="section-subheading mb-2 block">Contact</span>
            <h2 className="section-heading mb-6">Send Us a Message</h2>
            <p className="mb-8 text-muted-foreground">
              Have a question about memberships, classes, or corporate plans? Fill out the form and our team will get back to you within 24 hours.
            </p>

            {status === "success" ? (
              <div className="card-surface p-8 text-center">
                <div className="mb-4 font-display text-5xl text-primary">Thank You</div>
                <p className="text-muted-foreground">
                  We have received your message. A member of our team will reach out soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="interest" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Interested In
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    <option>General enquiry</option>
                    <option>Membership</option>
                    <option>Personal training</option>
                    <option>Corporate plan</option>
                    <option>Free trial</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us what you are looking for..."
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center rounded-md bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <div className="card-surface p-8">
              <h3 className="mb-6 font-display text-2xl uppercase tracking-tight text-foreground">Quick Contact</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4 text-sm text-muted-foreground">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>train@vajrafitness.in</span>
                </li>
                <li className="flex items-start gap-4 text-sm text-muted-foreground">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>+91 22 4930 2000</span>
                </li>
                <li className="flex items-start gap-4 text-sm text-muted-foreground">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>Monday – Sunday: 5:00 AM – 11:00 PM</span>
                </li>
              </ul>
            </div>

            <div className="card-surface p-8">
              <h3 className="mb-6 font-display text-2xl uppercase tracking-tight text-foreground">Locations</h3>
              <div className="space-y-6">
                {locations.map((location) => (
                  <div key={location.city} className="flex items-start gap-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <div className="font-display text-lg uppercase tracking-tight text-foreground">{location.city}</div>
                      <p className="text-sm text-muted-foreground">{location.address}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{location.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
