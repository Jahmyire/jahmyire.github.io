import type { ReactNode } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import BackToTop from "./BackToTop";
import Nav from "./Nav";

const CONTACT = {
  email: "jahmyire@gmail.com",
};

// Hero headline, one entry per animated word. `accent` words render in the serif italic accent.
const headline: { word: string; accent?: boolean }[] = [
  { word: "Full-stack" },
  { word: "engineer" },
  { word: "building" },
  { word: "AI", accent: true },
  { word: "products", accent: true },
  { word: "and" },
  { word: "the" },
  { word: "interfaces" },
  { word: "people" },
  { word: "actually" },
  { word: "use." },
];

// Floating project cards. Add `image` later (path in /public) to replace the placeholder label.
type FeaturedProject = {
  title: string;
  href?: string; // live site; makes the whole card a link
  note?: string; // small tag shown over the image, e.g. when a site is offline
  tags: string;
  label: string;
  image?: string;
  description: string;
  size: "wide" | "tall" | "full";
  offset?: string;
  delay: number;
};

// Desktop layout per card size: column span, image shape, and image download hint.
const CARD_SIZES = {
  wide: { span: "lg:col-span-7", aspect: "aspect-[16/10] lg:aspect-[16/11]", sizes: "(min-width: 1024px) 58vw, 100vw" },
  tall: { span: "lg:col-span-5", aspect: "aspect-[4/5] lg:aspect-[20/21]", sizes: "(min-width: 1024px) 42vw, 100vw" },
  full: { span: "lg:col-span-12", aspect: "aspect-[16/10] lg:aspect-[21/9]", sizes: "100vw" },
} as const;

const featuredProjects: FeaturedProject[] = [
  // Row 1: wide + tall
  {
    title: "REP Fitness",
    href: "https://repfitness.com/",
    image: "/rep.png",
    tags: "Full-Stack Engineering",
    label: "15,000+ orders a month",
    description:
      "I built and own the checkout behind every order. Beyond that: international storefront launches, plus the systems that keep operations, fulfillment and QA running.",
    size: "wide",
    delay: 0,
  },
  {
    title: "Purist",
    href: "https://www.puristnutrition.com/",
    image: "/purist.jpg",
    tags: "Development & Design",
    label: "Launch team",
    description:
      "REP's supplement brand. I was part of the launch team and I'm still on it today, handling most of the development and designing a number of its components and pages.",
    size: "tall",
    offset: "lg:mt-12",
    delay: 0.12,
  },
  // Row 2: tall + wide
  {
    title: "Spriteley",
    note: "No longer active",
    image: "/spriteley.png",
    tags: "Design & Development",
    label: "Built from scratch",
    description:
      "My first build fully off a hosted platform. It started from nothing and grew into the site it is today. Still one of my favorites.",
    size: "tall",
    offset: "lg:-mt-10",
    delay: 0,
  },
  {
    title: "Madison Avenue Couture",
    href: "https://madisonavenuecouture.com/",
    image: "/mac.jpg",
    tags: "Frontend Development",
    label: "Where SEO clicked",
    description:
      "A favorite client, and the project that taught me schema and how search ranking really works. SEO, app integrations, performance and design polish.",
    size: "wide",
    offset: "lg:mt-6",
    delay: 0.12,
  },
  // Row 3: wide + tall
  {
    title: "Crystorama",
    href: "https://www.crystorama.com/",
    image: "/crystorama.jpg",
    tags: "Design & Development",
    label: "The first launch",
    description:
      "The first site I ever launched. I designed and built the mobile homepage and developed nearly every page behind it.",
    size: "wide",
    offset: "lg:-mt-6",
    delay: 0,
  },
  {
    title: "BrochuWalker",
    href: "https://www.brochuwalker.com/",
    image: "/bw.jpg",
    tags: "Frontend Development",
    label: "A new look every other week",
    description:
      "My main focus in my final stretch at MinionMade. The site changed its look almost every other week, which kept it fast-moving and fun.",
    size: "tall",
    offset: "lg:mt-10",
    delay: 0.12,
  },
];

type Role = {
  company: string;
  title: string;
  dates: string;
  summary: string;
};

const roles: Role[] = [
  {
    company: "REP Fitness",
    title: "Full-Stack Engineer",
    dates: "2023 — Present",
    summary:
      "I own a lot of what sits between browsing and buying: checkout, international storefronts, and the product data behind every page. Lately that means shipping AI features too, and acting as the team's de facto design engineer.",
  },
  {
    company: "Spriteley",
    title: "Full-Stack Web Developer",
    dates: "2022 — 2023",
    summary:
      "Rebuilt the company's website from the ground up, then kept going: faster pages, backend services, and tooling that made the whole thing easy to keep updated.",
  },
  {
    company: "MinionMade",
    title: "Frontend Developer",
    dates: "2021 — 2022",
    summary:
      "Built storefronts for luxury and lifestyle brands, including Crystorama and Madison Avenue Couture, taking them from design handoff to launch.",
  },
  {
    company: "Huemor",
    title: "Shopify Developer",
    dates: "2021",
    summary: "Where it started: custom Shopify themes and turning designs into polished, working storefronts.",
  },
];

function ArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 48,
  height: 48,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "text-zinc-600 group-hover:text-brand-accent transition-colors duration-500",
};

type PersonalProject = {
  title: string;
  image?: string; // thumbnail in /public; replaces the icon
  href?: string; // live site; makes the whole card a link
  status: "Live" | "In progress";
  description: string;
  stack?: string[];
  icon: ReactNode;
};

const personalProjects: PersonalProject[] = [
  {
    title: "Dystopo",
    image: "/dystopo.png",
    href: "https://dystopo.vercel.app",
    status: "Live",
    description:
      "A platform that tracks what's changing in the world, from conflicts to corruption to climate, and breaks the bubble people's feeds lock them into. Built on a multi-agent architecture where specialist agents each watch their own beat.",
    stack: ["Next.js", "TypeScript", "Supabase", "Trigger.dev", "Claude"],
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: "3D Try-On",
    status: "In progress",
    description: "A Three.js clothing fit demo on a mannequin built to a real body type.",
    stack: ["Three.js"],
    icon: (
      <svg {...iconProps}>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    title: "Dissidia-inspired fighter",
    status: "In progress",
    description: "A solo indie game, my first.",
    icon: (
      <svg {...iconProps}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
];

const socials: { label: string; href: string; viewBox: string; path: string }[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/platypusjayy/",
    viewBox: "0 0 448 512",
    path: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/jahmyire.jones.5",
    viewBox: "0 0 320 512",
    path: "M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jahmyire-jones",
    viewBox: "0 0 448 512",
    path: "M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z",
  },
  {
    label: "GitHub",
    href: "https://github.com/Jahmyire",
    viewBox: "0 0 496 512",
    path: "M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z",
  },
];

// Turns a card into an external link when it has an href.
function linkProps(href?: string) {
  return href ? { as: "a" as const, href, target: "_blank", rel: "noopener noreferrer" } : {};
}

function Word({ delay, children }: { delay: number; children: ReactNode }) {
  return (
    <span className="word-mask">
      <span className="word-inner" style={{ animationDelay: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}

function SectionHeader({ title, meta, muted = "text-brand-muted" }: { title: string; meta: string; muted?: string }) {
  return (
    <Reveal className="flex justify-between items-end mb-16 border-b border-zinc-800 pb-6">
      <h2 className={`text-sm font-semibold uppercase tracking-widest ${muted}`}>{title}</h2>
      <span className={`text-xs ${muted}`}>{meta}</span>
    </Reveal>
  );
}

export default function Portfolio() {
  const wordDelay = (i: number) => 0.1 + i * 0.06;
  const afterHeadline = wordDelay(headline.length);

  return (
    <>
      <Nav />

      <main id="top" className="w-full pt-48 relative z-10">
        {/* Hero */}
        <section className="px-8 mb-40">
          <h1 className="text-[clamp(2.5rem,6vw,5.25rem)] font-light leading-[1.02] tracking-tight mb-16 max-w-6xl">
            {headline.map(({ word, accent }, i) => (
              <span key={i}>
                <Word delay={wordDelay(i)}>
                  {accent ? <span className="font-serif italic text-brand-accent">{word}</span> : word}
                </Word>{" "}
              </span>
            ))}
          </h1>

          <div className="grid grid-cols-12 gap-8">
            <div
              className="col-span-12 lg:col-span-6 flex items-center gap-3 blur-in"
              style={{ animationDelay: `${afterHeadline}s` }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-brand-muted"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="text-xl text-brand-muted">San Jose, CA</span>
            </div>
            <div
              className="col-span-12 lg:col-span-4 lg:col-start-9 flex flex-col justify-end blur-in"
              style={{ animationDelay: `${afterHeadline + 0.2}s` }}
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-medium uppercase tracking-widest text-brand-muted">
                  Currently
                </span>
              </div>
              <p className="text-lg font-medium">Full-Stack Engineer at REP Fitness</p>
            </div>
          </div>
        </section>

        {/* Selected Work (floating cards) */}
        <section id="work" className="px-8 mb-40 scroll-mt-24">
          <SectionHeader
            title="Selected Work"
            meta={`01 — ${String(featuredProjects.length).padStart(2, "0")}`}
          />

          <div className="grid grid-cols-12 gap-y-12 lg:gap-x-6 lg:gap-y-10">
            {featuredProjects.map((p) => (
              <Reveal
                key={p.title}
                delay={p.delay}
                {...linkProps(p.href)}
                className={`col-span-12 ${CARD_SIZES[p.size].span} project-card group block ${p.offset ?? ""}`}
              >
                <div
                  className={`${CARD_SIZES[p.size].aspect} bg-zinc-900 overflow-hidden isolate relative mb-5 rounded-2xl`}
                >
                  <div className="project-image relative w-full h-full bg-zinc-800 transition-transform duration-700 flex items-center justify-center">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={`${p.title} website`}
                        fill
                        sizes={CARD_SIZES[p.size].sizes}
                        className="object-cover"
                      />
                    ) : (
                      <span
                        className={`text-zinc-500 font-serif italic text-center px-4 ${p.size === "tall" ? "text-2xl" : "text-4xl"}`}
                      >
                        {p.label}
                      </span>
                    )}
                  </div>
                  {p.note && (
                    <span className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full bg-black/55 backdrop-blur-md border border-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                      {p.note}
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-2xl font-light mb-1">{p.title}</h3>
                    <p className="text-brand-muted text-sm uppercase tracking-wider mb-3">{p.tags}</p>
                    <p className="text-brand-text/70 leading-relaxed max-w-xl">{p.description}</p>
                  </div>
                  {p.href && (
                    <div className="w-10 h-10 shrink-0 border border-zinc-700 rounded-full flex items-center justify-center group-hover:bg-brand-text group-hover:text-brand-bg transition-colors duration-300">
                      <ArrowIcon />
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="px-8 mb-40 scroll-mt-24">
          <SectionHeader title="Experience" meta="2021 — Present" />

          <ol>
            {roles.map((role, r) => (
              <Reveal
                as="li"
                key={role.company}
                delay={(r % 2) * 0.08}
                className="grid grid-cols-12 gap-y-4 lg:gap-x-12 py-10 border-t border-zinc-800 first:border-t-0 first:pt-0"
              >
                <div className="col-span-12 lg:col-span-4">
                  <h3 className="text-3xl font-light mb-2">{role.company}</h3>
                  <p className="text-brand-muted text-sm uppercase tracking-wider">
                    {role.title} <span className="opacity-60">· {role.dates}</span>
                  </p>
                </div>
                <p
                  className={`col-span-12 lg:col-span-8 font-light leading-snug ${
                    r === 0 ? "text-xl lg:text-2xl" : "text-lg lg:text-xl text-brand-text/75"
                  }`}
                >
                  {role.summary}
                </p>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Personal */}
        <section
          id="personal"
          className="bg-[#0A0C14] text-white py-32 px-8 mx-4 lg:mx-8 mb-40 border border-zinc-800 rounded-3xl relative overflow-hidden scroll-mt-0"
        >
          <SectionHeader title="Personal Projects" meta="Self-Initiated Works" muted="text-zinc-500" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {personalProjects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.12} {...linkProps(p.href)} className="group block">
                <div className="aspect-square bg-zinc-800 mb-6 flex items-center justify-center border border-zinc-800 group-hover:border-zinc-700 transition-colors overflow-hidden isolate rounded-2xl relative">
                  <span
                    className={`absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full bg-black/55 backdrop-blur-md border border-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-widest ${
                      p.status === "Live" ? "text-green-400" : "text-zinc-400"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        p.status === "Live" ? "bg-green-500 animate-pulse" : "bg-zinc-500"
                      }`}
                    />
                    {p.status}
                  </span>
                  <div className="relative w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={`${p.title} screenshot`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    ) : (
                      p.icon
                    )}
                  </div>
                </div>
                <h4 className="text-lg font-medium mb-2 flex items-center gap-2">
                  <span>
                    <span className="text-zinc-500 tabular-nums">{String(i + 1).padStart(3, "0")} — </span>
                    {p.title}
                  </span>
                  {p.href && (
                    <span className="text-zinc-500 group-hover:text-brand-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300">
                      <ArrowIcon />
                    </span>
                  )}
                </h4>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">{p.description}</p>
                {p.stack && (
                  <ul className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <li
                        key={s}
                        className="text-[11px] uppercase tracking-wider text-zinc-400 border border-zinc-800 rounded-full px-3 py-1"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
        </section>

        {/* About + Get in touch (side by side on desktop) */}
        <div className="px-8 mb-32 grid grid-cols-12 gap-y-32 lg:gap-x-16">
        <section id="about" className="col-span-12 lg:col-span-7 scroll-mt-24">
          <SectionHeader title="About" meta="Since 2020" />
          <Reveal
            as="p"
            className="text-[clamp(1.5rem,3vw,2.5rem)] lg:text-[clamp(1.5rem,2.2vw,2.25rem)] font-light leading-snug max-w-5xl"
          >
            My background is in <span className="font-serif italic text-brand-accent">neuroscience</span>, not
            computer science. Coding started as a weekend project in 2020 and turned into a career. Six years
            later, I build full-stack products end to end: the systems behind them, the interfaces on top, and
            lately, the AI that powers them.{" "}
            <span className="text-brand-muted">
              With no designer on my team, I also design the experiences I build, starting from the customer and
              working back to the tech.
            </span>
          </Reveal>
        </section>

        <section id="contact" className="col-span-12 lg:col-span-5 scroll-mt-24">
          <SectionHeader title="Get in touch" meta="Email" />
          <Reveal
            as="a"
            href={`mailto:${CONTACT.email}`}
            className="inline-block whitespace-nowrap text-[34px] sm:text-[clamp(2.5rem,6vw,5rem)] lg:text-[clamp(1.75rem,2.9vw,3.25rem)] font-light leading-tight hover:italic"
          >
            {CONTACT.email}
          </Reveal>
        </section>
        </div>

        {/* Footer */}
        <footer className="px-8 pb-20">

          <Reveal className="grid grid-cols-12 gap-8 border-t border-zinc-800 pt-12">
            <div className="col-span-12 lg:col-span-4">
              <p className="text-sm text-brand-muted">
                © {new Date().getFullYear()} Jahmyire. All rights reserved. <br /> Based in San Jose, CA.
              </p>
            </div>
            <div className="col-span-6 lg:col-span-2 lg:col-start-9">
              <p className="text-xs font-bold uppercase mb-4 tracking-tighter">Elsewhere</p>
              <ul className="flex items-center gap-5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      title={s.label}
                      className="block text-white opacity-90 hover:opacity-100 hover:text-brand-accent hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox={s.viewBox}
                        aria-hidden="true"
                        focusable="false"
                        className="h-5 w-auto"
                      >
                        <path fill="currentColor" d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-6 lg:col-span-2 lg:col-start-11 flex justify-end items-end">
              <BackToTop />
            </div>
          </Reveal>
        </footer>
      </main>
    </>
  );
}
