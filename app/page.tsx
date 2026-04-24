"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Phone,
  ArrowUpRight,
  MapPin,
  Code2,
  Rocket,
  GraduationCap,
  Terminal,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MeshBackground } from "@/components/mesh-background";

const AvatarThreeBackground = dynamic(
  () => import("@/components/avatar-three-background"),
  { ssr: false }
);

const skills = [
  { name: "HTML", glyph: "</>" },
  { name: "CSS", glyph: "{ }" },
  { name: "JavaScript", glyph: "JS" },
  { name: "TypeScript", glyph: "TS" },
  { name: "React", glyph: "⚛" },
  { name: "Next.js", glyph: "▲" },
  { name: "Tailwind CSS", glyph: "≡" },
  { name: "UI / UX", glyph: "◎" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.05 },
  },
};

export default function Page() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-gray-950 font-sans text-gray-400 antialiased">
      <MeshBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-24 px-5 py-16 sm:px-8 sm:py-24 lg:py-32">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactFooter />
      </div>
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative flex flex-col items-center text-center">
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-tight text-gray-300"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gray-300 opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gray-200" />
        </span>
        Available for opportunities
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-20"
        >
          <AvatarThreeBackground />
        </div>

        <div className="relative h-40 w-40 overflow-hidden rounded-full border border-white/10 sm:h-48 sm:w-48">
          <Image
            src="/profile.jpg"
            alt="Ramdintluanga"
            fill
            priority
            sizes="(max-width: 640px) 160px, 192px"
            className="object-cover"
          />
        </div>
      </motion.div>

      <motion.h1
        initial="hidden"
        animate="show"
        custom={1}
        variants={fadeUp}
        className="text-5xl font-bold tracking-tight text-gray-100 sm:text-6xl lg:text-7xl"
      >
        Ramdintluanga
      </motion.h1>

      <motion.p
        initial="hidden"
        animate="show"
        custom={2}
        variants={fadeUp}
        className="mt-4 text-lg font-medium tracking-tight text-gray-400 sm:text-xl"
      >
        Software Engineer
      </motion.p>

      <motion.div
        initial="hidden"
        animate="show"
        custom={3}
        variants={fadeUp}
        className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
      >
        <a href="#contact">
          <Button size="lg" className="w-full sm:w-auto">
            <Phone className="h-4 w-4" />
            Contact Me
          </Button>
        </a>
        <a href="#projects">
          <Button variant="glass" size="lg" className="w-full sm:w-auto">
            <Terminal className="h-4 w-4" />
            View Work
          </Button>
        </a>
      </motion.div>
    </section>
  );
}

function AboutSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeUp}
      className="relative mx-auto w-full max-w-3xl"
    >
      <SectionLabel>About</SectionLabel>

      <Card className="mt-10 p-6 sm:p-8">
        <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
          I am a passionate{" "}
          <span className="font-medium text-gray-100">Software Engineer</span>{" "}
          dedicated to building clean and user-friendly websites. Currently
          developing my main project,{" "}
          <span className="font-medium text-gray-100">ladinda.io</span>, where I
          focus on turning ideas into functional digital experiences. I love
          learning new technologies and solving complex problems through code.
        </p>
      </Card>
    </motion.section>
  );
}

function SkillsSection() {
  return (
    <section className="mx-auto w-full max-w-4xl">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
      >
        <SectionLabel>Skills</SectionLabel>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        variants={stagger}
        className="mt-10 flex flex-wrap justify-center gap-2"
      >
        {skills.map((s) => (
          <motion.div
            key={s.name}
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium tracking-tight text-gray-200 transition-colors hover:border-white/20 hover:bg-white/[0.07]"
          >
            <span className="text-xs font-semibold text-gray-500">
              {s.glyph}
            </span>
            <span>{s.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto w-full max-w-5xl">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
      >
        <SectionLabel>Projects</SectionLabel>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={stagger}
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-6"
      >
        <motion.div variants={fadeUp} className="sm:col-span-4 sm:row-span-2">
          <Card className="group flex h-full flex-col gap-4 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-bold tracking-tight text-gray-100 sm:text-3xl">
                ladinda.io
              </h3>
              <Badge variant="inDev">In Development</Badge>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
              A modern web platform currently being built to provide a great
              user experience.
            </p>

            <div className="mt-auto pt-2">
              <a
                href="https://ladinda.io"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium tracking-tight text-gray-200 transition-colors hover:text-white"
              >
                Visit site
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} className="sm:col-span-2">
          <Card className="h-full p-6">
            <TileIcon>
              <Rocket className="h-4 w-4" />
            </TileIcon>
            <h4 className="mt-4 text-base font-bold tracking-tight text-gray-100">
              Current Focus
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              Building full-stack skills with React and Next.js.
            </p>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} className="sm:col-span-2">
          <Card className="h-full p-6">
            <TileIcon>
              <MapPin className="h-4 w-4" />
            </TileIcon>
            <h4 className="mt-4 text-base font-bold tracking-tight text-gray-100">
              Location
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              Mizoram, India
              <br />
              <span className="text-gray-500">Remote available</span>
            </p>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} className="sm:col-span-3">
          <Card className="h-full p-6">
            <TileIcon>
              <GraduationCap className="h-4 w-4" />
            </TileIcon>
            <h4 className="mt-4 text-base font-bold tracking-tight text-gray-100">
              Learning
            </h4>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["TypeScript", "System Design", "Animation", "Performance"].map(
                (t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs font-medium tracking-tight text-gray-300"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} className="sm:col-span-3">
          <Card className="h-full p-6">
            <TileIcon>
              <Code2 className="h-4 w-4" />
            </TileIcon>
            <h4 className="mt-4 text-base font-bold tracking-tight text-gray-100">
              Principle
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              Clean code, great user experience, and an eye for detail.
            </p>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}

function ContactFooter() {
  return (
    <footer
      id="contact"
      className="mx-auto flex w-full max-w-4xl flex-col items-center gap-10 text-center"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="w-full"
      >
        <SectionLabel>Contact</SectionLabel>

        <Card className="mt-10 flex flex-col items-center gap-6 p-6 sm:flex-row sm:justify-between sm:p-8 sm:text-left">
          <div>
            <h4 className="text-lg font-bold tracking-tight text-gray-100 sm:text-xl">
              Let&apos;s build something together.
            </h4>
            <p className="mt-1 text-sm text-gray-400">
              Reach out — call only.
            </p>
          </div>
          <a
            href="tel:+918798069424"
            className="inline-flex items-center gap-2 text-base font-medium tracking-tight text-gray-100 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4 text-gray-400" />
            +91 87980 69424
          </a>
        </Card>
      </motion.div>

      <p className="text-xs font-medium tracking-tight text-gray-600">
        © {new Date().getFullYear()} Ramdintluanga
      </p>
    </footer>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-3xl font-bold tracking-tight text-gray-100 sm:text-4xl">
        {children}
      </h2>
      <div className="mt-4 h-px w-12 bg-white/10" />
    </div>
  );
}

function Card({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-xl border border-white/10 bg-white/[0.02] transition-colors hover:border-white/20 ${className}`}
    >
      {children}
    </div>
  );
}

function TileIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-300">
      {children}
    </div>
  );
}
