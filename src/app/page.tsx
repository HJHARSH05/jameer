"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bike,
  CarFront,
  CheckCircle2,
  ChevronRight,
  Clock3,
  GraduationCap,
  HeartHandshake,
  IndianRupee,
  MapPin,
  Menu,
  Navigation2,
  PhoneCall,
  Route,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { pithoragarhCoverageNote, pithoragarhServiceAreas } from "@/data/pithoragarhServiceAreas";

type RideType = "Bike Taxi" | "Taxi" | "Pink Ride" | "Student Safety Ride";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Coverage", href: "#coverage" },
  { label: "Safety", href: "#safety" },
  { label: "Pricing", href: "#pricing" },
  { label: "Careers", href: "#become-driver" },
  { label: "Contact", href: "#contact" },
];

const rideTypes: RideType[] = ["Bike Taxi", "Taxi", "Pink Ride", "Student Safety Ride"];

const fareMultipliers: Record<RideType, number> = {
  "Bike Taxi": 12,
  Taxi: 18,
  "Pink Ride": 19,
  "Student Safety Ride": 15,
};

const whyChoose = [
  {
    title: "Verified drivers",
    description: "Identity, vehicle, and quality checks make the platform feel dependable.",
    icon: ShieldCheck,
  },
  {
    title: "Affordable pricing",
    description: "Transparent estimates scale from short urban trips to intercity journeys.",
    icon: IndianRupee,
  },
  {
    title: "Live tracking",
    description: "Passengers and guardians get clear visibility throughout the ride.",
    icon: Navigation2,
  },
  {
    title: "Fast response",
    description: "The booking flow is designed to feel quick, simple, and low friction.",
    icon: Zap,
  },
  {
    title: "Community first",
    description: "The brand should create local opportunities and long-term trust.",
    icon: HeartHandshake,
  },
  {
    title: "Technology driven",
    description: "The stack is ready for maps, realtime events, payments, and growth.",
    icon: Sparkles,
  },
];

const services = [
  {
    title: "Bike Taxi",
    description: "Fast single-rider mobility for short city trips and busy routes.",
    icon: Bike,
  },
  {
    title: "Taxi",
    description: "Comfortable four-wheeler rides for families, professionals, and groups.",
    icon: CarFront,
  },
  {
    title: "Pink Ride",
    description: "Women-friendly travel with comfort cues and strong safety visibility.",
    icon: Users,
  },
  {
    title: "Student Safety Ride",
    description: "Trusted pickup and drop for children, schools, and guardians.",
    icon: GraduationCap,
  },
  {
    title: "Intercity",
    description: "Reliable long-distance travel built for planning and route confidence.",
    icon: Route,
  },
  {
    title: "Parcel Delivery",
    description: "Fast, trackable parcel movement for individuals and businesses.",
    icon: Truck,
  },
];

const futureBrands = ["JAAMER LUXE", "JAAMER EXPRESS", "JAAMER TRAVEL", "JAAMER PAY"];

const testimonials = [
  {
    quote:
      "The platform feels premium, but the real difference is how safe and simple the journey experience feels.",
    name: "Aarav Mehta",
    role: "Early customer",
  },
  {
    quote:
      "The student safety concept is exactly the kind of trust-first mobility families want in a growing city.",
    name: "Ananya Negi",
    role: "Parent",
  },
  {
    quote:
      "This is clearly built to scale. The brand, product thinking, and tech direction all feel aligned.",
    name: "Rohit Sharma",
    role: "Product advisor",
  },
];

const faqItems = [
  {
    question: "Is the website ready for future app and backend expansion?",
    answer:
      "Yes. The current structure is reusable and can connect to API routes, realtime updates, payments, and auth later without redesigning the UI.",
  },
  {
    question: "Will the map module support Leaflet now and Google Maps or Mapbox later?",
    answer:
      "Yes. The tracking area is designed as a replaceable surface so the map provider can change behind the same interface.",
  },
  {
    question: "Can the site support ride booking, driver onboarding, and contact forms?",
    answer:
      "Yes. The implementation already includes a validated contact form and can be extended into booking and onboarding flows.",
  },
];

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().min(8, "Please enter a valid phone number."),
  message: z.string().min(10, "Please add a short message."),
});

type ContactValues = z.infer<typeof contactSchema>;

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-sm uppercase tracking-[0.4em] text-[var(--gold)]">{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">{description}</p>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75">
      {children}
    </span>
  );
}

function groupCoverageAreas(areas: readonly string[]) {
  const groups = new Map<string, string[]>();

  areas.forEach((area) => {
    const group = area.split(" ")[0] ?? area;
    const current = groups.get(group) ?? [];
    current.push(area);
    groups.set(group, current);
  });

  return Array.from(groups.entries()).map(([group, items]) => ({ group, items }));
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [rideType, setRideType] = useState<RideType>("Taxi");
  const [distance, setDistance] = useState(8);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const estimatedFare = Math.max(45 + distance * fareMultipliers[rideType], 70);
  const coverageGroups = groupCoverageAreas(pithoragarhServiceAreas);

  const onContactSubmit = async () => {
    setSubmitted(true);
    reset();
  };

  return (
    <main className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.12),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(201,205,210,0.09),_transparent_26%),linear-gradient(180deg,#090909_0%,#090909_100%)] text-white">
      <div className="pointer-events-none absolute inset-0 grid-mesh opacity-40" />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "px-4 py-4" : "px-4 py-5"}`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 ${
            scrolled ? "glass-panel" : "border border-transparent bg-transparent"
          }`}
        >
          <a href="#hero" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(212,175,55,0.35)] bg-[rgba(212,175,55,0.08)] text-[var(--gold)] shadow-[0_0_32px_rgba(212,175,55,0.15)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold tracking-[0.22em] text-white">
                JAAMER GO
              </p>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[var(--muted)]">
                Ride service for Pithoragarh
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-[var(--muted)] lg:flex">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/20 hover:bg-white/5 sm:inline-flex"
            >
              Become Driver
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-semibold text-black shadow-[0_16px_40px_rgba(212,175,55,0.3)] transition-transform hover:-translate-y-0.5"
            >
              Book a ride
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <section id="hero" className="relative isolate pt-36 sm:pt-40">
        <div className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.22),_transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent)]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
              <Pill>24/7 local rides</Pill>
              <Pill>Bike taxi, taxi, safety rides</Pill>
              <Pill>Live tracking</Pill>
            </div>

            <div className="space-y-6">
              <h1 className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Ride booking for Pithoragarh that feels fast, safe, and simple.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
                A professional ride-hailing service for daily commutes, family travel, student safety, and women-focused rides.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3.5 font-semibold text-black transition-transform hover:-translate-y-0.5"
              >
                Book Ride
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#become-driver"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
              >
                Become Driver
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3.5 font-semibold text-white/80 transition hover:border-white/20 hover:text-white"
              >
                Learn More
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Trusted trips", "Verified drivers, live tracking, and clear trip status."],
                ["Local coverage", "Built for daily city use across Pithoragarh neighborhoods."],
                ["Simple booking", "Fast ride selection with a clean app-style interface."],
              ].map(([label, copy]) => (
                <div key={label} className="glass-panel rounded-[1.75rem] p-5">
                  <p className="text-sm font-semibold text-white">{label}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{copy}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: "easeOut", delay: 0.12 }}
            className="relative"
          >
            <div className="absolute -left-8 top-14 h-28 w-28 rounded-full bg-[rgba(212,175,55,0.24)] blur-3xl" />
            <div className="absolute -right-10 bottom-8 h-36 w-36 rounded-full bg-[rgba(201,205,210,0.14)] blur-3xl" />

            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6">
              <div className="absolute inset-x-0 top-0 h-56 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent)]" />
              <div className="relative rounded-[1.6rem] border border-white/10 bg-[linear-gradient(180deg,#111,#080808)] p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-[var(--muted)]">Quick booking</p>
                    <p className="mt-2 font-display text-3xl font-semibold text-white">Choose a ride in seconds</p>
                  </div>
                  <div className="rounded-full border border-[rgba(34,197,94,0.25)] bg-[rgba(34,197,94,0.08)] px-4 py-2 text-sm text-[var(--success)]">
                    Driver in 6 min
                  </div>
                </div>

                <div className="mt-8 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">From</p>
                    <p className="mt-2 text-lg font-medium text-white">Clock Tower, Pithoragarh</p>
                    <div className="my-4 h-px bg-white/10" />
                    <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">To</p>
                    <p className="mt-2 text-lg font-medium text-white">Aincholi or any covered area</p>
                    <div className="mt-5 flex items-center gap-2 text-sm text-[var(--muted)]">
                      <MapPin className="h-4 w-4 text-[var(--gold)]" />
                      Pickup and drop coverage designed for daily city use
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                        <p className="text-xs text-[var(--muted)]">ETA</p>
                        <p className="mt-1 text-lg font-semibold text-white">6 min</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                        <p className="text-xs text-[var(--muted)]">Fare</p>
                        <p className="mt-1 text-lg font-semibold text-white">₹125</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-5">
                      <p className="text-sm text-[var(--muted)]">Choose a ride</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {["Bike Taxi", "Taxi", "Pink Ride", "Student Safety"].map((item) => (
                          <span key={item} className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm text-white/80">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-5">
                      <p className="text-sm text-[var(--muted)]">Driver info</p>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(34,197,94,0.08)] text-[var(--success)]">
                          <CheckCircle2 className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium text-white">Verified driver</p>
                          <p className="text-sm text-[var(--muted)]">4.9 rating • clean vehicle • on route</p>
                        </div>
                      </div>
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3.5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
                    >
                      Book this ride
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="About JAAMER"
          title="A practical ride service built for daily city movement."
          description="JAAMER GO is designed like a serious mobility product: clear booking, visible pricing, trusted drivers, and support for local coverage in Pithoragarh."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-4">
          {[
            ["Company story", "Built for local riders who need a reliable and professional transport option."],
            ["Mission", "Make everyday travel simple, safe, and easy to book on mobile."],
            ["Vision", "Grow into a trusted regional ride-hailing brand with strong service quality."],
            ["Core values", "Trust, punctuality, safety, convenience, and local service quality."],
          ].map(([title, copy]) => (
            <div key={title} className="glass-panel rounded-[1.6rem] p-6">
              <p className="font-display text-xl font-semibold text-white">{title}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="why-choose" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Why Choose JAAMER"
          title="A clean ride-hailing experience with the essentials upfront."
          description="The interface focuses on the things riders care about most: availability, safety, price clarity, and driver trust."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {whyChoose.map((item) => (
            <motion.div key={item.title} whileHover={{ y: -6 }} className="glass-panel rounded-[1.6rem] p-6 transition-transform">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(212,175,55,0.1)] text-[var(--gold)]">
                <item.icon className="h-5 w-5" />
              </div>
              <p className="mt-5 font-display text-2xl font-semibold text-white">{item.title}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Services"
          title="Built to support the first ride and the next brand line."
          description="The services section should read like a premium product portfolio, not a utility list."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <motion.div key={service.title} whileHover={{ y: -6 }} className="glass-panel rounded-[1.6rem] p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(212,175,55,0.1)] text-[var(--gold)]">
                  <service.icon className="h-5 w-5" />
                </div>
                <ChevronRight className="h-5 w-5 text-white/40" />
              </div>
              <p className="mt-5 font-display text-2xl font-semibold text-white">{service.title}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{service.description}</p>
              <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--gold)]">
                Learn more
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="coverage" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Pithoragarh Coverage"
          title="Service locations we currently cover across the city."
          description={`${pithoragarhCoverageNote} The list is grouped by locality so passengers can quickly find the nearest service cluster.`}
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {coverageGroups.map((group) => (
            <div key={group.group} className="glass-panel rounded-[1.6rem] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-[var(--gold)]">{group.group}</p>
                  <p className="mt-2 font-display text-2xl font-semibold text-white">{group.items.length} locations</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[var(--gold)]">
                  <MapPin className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="student-safety-ride" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-5">
            <SectionTitle
              eyebrow="Student Safety Ride"
              title="Designed for families, schools, and trust."
              description="A dedicated safety experience with guardian awareness, scheduled pickups, and a calm product language."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                [ShieldCheck, "Guardian tracking"],
                [Clock3, "Scheduled pickup"],
                [Navigation2, "Live notifications"],
                [ShieldAlert, "SOS support"],
              ].map(([Icon, label]) => (
                <div key={label as string} className="glass-panel rounded-[1.4rem] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(212,175,55,0.1)] text-[var(--gold)]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <p className="font-medium text-white">{label as string}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6">
            <div className="rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[var(--muted)]">Safety journey</p>
                  <p className="mt-1 font-display text-3xl text-white">Child pickup flow</p>
                </div>
                <GraduationCap className="h-8 w-8 text-[var(--gold)]" />
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ["Parent", "Trip visibility and alerts"],
                  ["School", "Scheduled route adherence"],
                  ["Student", "Comfort and punctuality"],
                  ["GPS", "Location-aware tracking"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-[1.3rem] border border-white/10 bg-black/25 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">{label}</p>
                    <p className="mt-2 text-sm font-medium text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pink-ride" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="glass-panel overflow-hidden rounded-[2rem]">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-[linear-gradient(180deg,rgba(212,175,55,0.12),rgba(255,255,255,0.03))] p-8 lg:p-10">
              <p className="text-sm uppercase tracking-[0.4em] text-[var(--gold)]">Pink Ride</p>
              <h2 className="mt-4 font-display text-4xl font-semibold text-white">
                A comfortable and secure layer of the brand.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted)]">
                Crafted for women passengers with a calm interface, clear safety cues, and a service story centered on confidence and ease.
              </p>
            </div>
            <div className="grid gap-4 p-8 lg:grid-cols-2 lg:p-10">
              {[
                "Female riders",
                "Women passengers",
                "Live tracking",
                "SOS support",
              ].map((item) => (
                <div key={item} className="rounded-[1.3rem] border border-white/10 bg-white/[0.03] p-5">
                  <p className="font-medium text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="safety" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Safety Features"
          title="A premium shield layer across every journey."
          description="The interface should communicate safety without feeling clinical or overwhelming."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[
            ["Live tracking", "Passengers and guardians can follow the route in real time."],
            ["Guardian sharing", "Trip links and route progress can be shared instantly."],
            ["Driver verification", "Driver and vehicle information stays visible and auditable."],
            ["Ride history", "Users can review trip details and maintain confidence over time."],
            ["Ratings", "Feedback keeps the marketplace transparent and accountable."],
            ["Emergency support", "SOS pathways and assistance surfaces remain close at hand."],
          ].map(([title, copy]) => (
            <div key={title} className="glass-panel rounded-[1.6rem] p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-1 h-5 w-5 text-[var(--gold)]" />
                <div>
                  <p className="font-semibold text-white">{title}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{copy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Pricing"
          title="A clean fare calculator for MVP conversations."
          description="This keeps the UI useful now while making room for a later backend fare engine or dynamic pricing rules."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <div className="space-y-5">
              <label className="block text-sm text-[var(--muted)]">
                Ride type
                <select
                  value={rideType}
                  onChange={(event) => setRideType(event.target.value as RideType)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-[var(--gold)]"
                >
                  {rideTypes.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>

              <label className="block text-sm text-[var(--muted)]">
                Distance: {distance} km
                <input
                  type="range"
                  min="1"
                  max="35"
                  value={distance}
                  onChange={(event) => setDistance(Number(event.target.value))}
                  className="mt-3 w-full accent-[var(--gold)]"
                />
              </label>

              <div className="rounded-[1.5rem] border border-white/10 bg-[rgba(212,175,55,0.08)] p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-[var(--gold)]">Estimated fare</p>
                <p className="mt-3 font-display text-5xl font-semibold text-white">₹{estimatedFare}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Indicative only. Backend pricing, surge rules, and coupons can be layered later.
                </p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Start", "Base fare from chosen service"],
                ["Distance", `${distance} km route span`],
                ["Type", rideType],
                ["ETA", `${Math.max(5, Math.round(distance * 1.2))} min`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[1.3rem] border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">{label}</p>
                  <p className="mt-2 text-lg font-medium text-white">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-6">
              <p className="font-display text-2xl text-white">Future-ready pricing surface</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                This module can later connect to API routes, live rate cards, demand-based pricing, or payment checkout without changing the layout.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="future-brands" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Future Brands"
          title="A portfolio structure that can grow with the company."
          description="These brands should feel like extensions of the same premium platform, not disconnected products."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {futureBrands.map((brand) => (
            <div key={brand} className="glass-panel rounded-[1.6rem] p-6">
              <p className="font-display text-2xl font-semibold text-white">{brand}</p>
              <span className="mt-4 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                Coming soon
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="mobile-app-preview" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Mobile App Preview"
          title="A mobile product surface that feels ready to ship."
          description="Use this section to present the booking, tracking, payment, and driver journey as polished mobile screens."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-4">
          {[
            ["Booking", "Ride request, service choice, and pickup setup."],
            ["Tracking", "Live route progress and ETA updates."],
            ["Payments", "Razorpay and UPI-ready checkout surfaces."],
            ["Driver profile", "Ratings, vehicle details, and trust cues."],
          ].map(([title, copy]) => (
            <div key={title} className="glass-panel rounded-[2rem] p-5">
              <div className="mx-auto flex aspect-[9/16] w-full max-w-[11rem] items-center justify-center rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-4">
                <div className="flex h-full w-full flex-col justify-between rounded-[1.5rem] border border-white/10 bg-black/35 p-4 text-sm text-white/80">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                    <span>JAAMER</span>
                    <span>{title}</span>
                  </div>
                  <div className="rounded-[1.2rem] border border-white/10 bg-[rgba(212,175,55,0.1)] p-4 text-left">
                    <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--gold)]">Preview</p>
                    <p className="mt-2 font-medium text-white">{copy}</p>
                  </div>
                  <div className="h-20 rounded-[1rem] border border-dashed border-white/15" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="become-driver" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="glass-panel rounded-[2rem] p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <SectionTitle
                eyebrow="Become Driver"
                title="A reliable platform for flexible local earning."
                description="The driver journey should feel supportive, transparent, and easy to join, especially for local employment and community growth."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Flexible working",
                  "Weekly earnings",
                  "Local employment",
                  "Reliable platform",
                ].map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-[1.6rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6">
              <p className="font-display text-2xl text-white">Driver application module</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                This section can later connect to a secure application workflow, document upload, and onboarding sequence.
              </p>
              <a href="#contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 font-semibold text-black">
                Apply now
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="Testimonials"
          title="Signal trust with real-feeling feedback."
          description="The site should show that the brand is premium, but grounded in user confidence and community value."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="glass-panel rounded-[1.6rem] p-6">
              <div className="flex gap-1 text-[var(--gold)]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-base leading-8 text-white/90">“{item.quote}”</p>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-medium text-white">{item.name}</p>
                <p className="text-sm text-[var(--muted)]">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionTitle
          eyebrow="FAQ"
          title="Answer the practical questions early."
          description="A premium brand still needs clarity on how the product works and grows."
        />

        <div className="mt-10 space-y-4">
          {faqItems.map((item) => (
            <details key={item.question} className="glass-panel group rounded-[1.5rem] p-6">
              <summary className="cursor-pointer list-none font-medium text-white outline-none">
                <span className="flex items-center justify-between gap-4">
                  <span>{item.question}</span>
                  <ChevronRight className="h-5 w-5 transition group-open:rotate-90" />
                </span>
              </summary>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--muted)]">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <div>
            <SectionTitle
              eyebrow="Contact"
              title="Make the next step feel effortless."
              description="Use this section for ride bookings, partnership inquiries, driver onboarding, and general contact."
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                [PhoneCall, "Phone", "+91 00000 00000"],
                [MapPin, "Office", "Uttarakhand, India"],
              ].map(([Icon, label, value]) => (
                <div key={label as string} className="glass-panel rounded-[1.5rem] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(212,175,55,0.1)] text-[var(--gold)]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--muted)]">{label as string}</p>
                      <p className="font-medium text-white">{value as string}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit(onContactSubmit)} className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-[var(--muted)]">
                Name
                <input
                  {...register("name")}
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-[var(--gold)]"
                />
                {errors.name && <span className="text-xs text-[var(--danger)]">{errors.name.message}</span>}
              </label>

              <label className="space-y-2 text-sm text-[var(--muted)]">
                Email
                <input
                  {...register("email")}
                  type="email"
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-[var(--gold)]"
                />
                {errors.email && <span className="text-xs text-[var(--danger)]">{errors.email.message}</span>}
              </label>

              <label className="space-y-2 text-sm text-[var(--muted)] sm:col-span-2">
                Phone
                <input
                  {...register("phone")}
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-[var(--gold)]"
                />
                {errors.phone && <span className="text-xs text-[var(--danger)]">{errors.phone.message}</span>}
              </label>

              <label className="space-y-2 text-sm text-[var(--muted)] sm:col-span-2">
                Message
                <textarea
                  {...register("message")}
                  rows={5}
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-[var(--gold)]"
                />
                {errors.message && <span className="text-xs text-[var(--danger)]">{errors.message.message}</span>}
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 font-semibold text-black transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                Send message
                <ArrowRight className="h-4 w-4" />
              </button>
              {submitted && (
                <p className="text-sm text-[var(--success)]">
                  Message captured. Connect this form to your backend next.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black/35">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="space-y-4">
            <div>
              <p className="font-display text-2xl font-semibold tracking-[0.22em] text-white">JAAMER GO</p>
              <p className="mt-2 text-sm text-[var(--muted)]">Beyond Limits.</p>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">
              Premium mobility and digital solutions designed to grow with trust, safety, and mountain-rooted identity.
            </p>
          </div>

          <div className="grid gap-2 text-sm text-[var(--muted)] sm:grid-cols-2 lg:text-right">
            <a href="#about" className="hover:text-white">
              About
            </a>
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#pricing" className="hover:text-white">
              Pricing
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
