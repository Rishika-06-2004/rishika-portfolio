"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Code,
  Coffee,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Terminal,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const TERMINAL_LINES = [
  [
    { text: "const", className: "text-cyan-300" },
    { text: " student", className: "text-white" },
    { text: " = ", className: "text-slate-200" },
    { text: "'Rishika Bhowmick';", className: "text-green-300" },
  ],
  [{ text: "git pull --rebase", className: "text-white" }],
  [
    { text: "git commit", className: "text-white" },
    { text: " -m ", className: "text-cyan-300" },
    { text: '"update portfolio"', className: "text-green-300" },
  ],
  [
    { text: "console", className: "text-white" },
    { text: ".log", className: "text-cyan-300" },
    { text: "(", className: "text-slate-200" },
    { text: '"Hello, World!"', className: "text-green-300" },
    { text: ");", className: "text-slate-200" },
  ],
];
const HOLD_TICKS = 20;
const LINE_LENGTHS = TERMINAL_LINES.map((line) =>
  line.reduce((sum, segment) => sum + segment.text.length, 0),
);
const LINE_CYCLE_STARTS = LINE_LENGTHS.map(
  (_, index) =>
    LINE_LENGTHS.slice(0, index).reduce((sum, length) => sum + length, 0) +
    index * HOLD_TICKS,
);
const SEGMENT_STARTS = TERMINAL_LINES.map((line) =>
  line.map((_, index) =>
    line
      .slice(0, index)
      .reduce((sum, segment) => sum + segment.text.length, 0),
  ),
);
const TOTAL_CYCLE =
  LINE_LENGTHS.reduce((sum, length) => sum + length, 0) +
  HOLD_TICKS * TERMINAL_LINES.length;

const STATUS_WORDS = [
  "Coding...",
  "Deploying...",
  "Testing...",
  "Optimizing...",
  "Learning...",
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rishika-bhowmick-2403b529a/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/Rishika-06-2004",
    icon: Github,
  },
  {
    label: "Email",
    href: "mailto:rishikabhowmick06@gmail.com",
    icon: Mail,
  },
];

export default function Hero() {
  const [photoError, setPhotoError] = useState(false);
  const [tick, setTick] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const interval = window.setInterval(() => {
      setStatusIndex((index) => (index + 1) % STATUS_WORDS.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let index = 0;
    const interval = window.setInterval(() => {
      if (reduceMotion) {
        setTick(LINE_LENGTHS[0]);
        window.clearInterval(interval);
        return;
      }

      index += 1;
      setTick(index);
    }, 45);

    return () => window.clearInterval(interval);
  }, []);

  const cycleTick = tick % TOTAL_CYCLE;
  const currentLineIndex = LINE_CYCLE_STARTS.reduce(
    (current, start, index) => (cycleTick >= start ? index : current),
    0,
  );
  const currentLineTyped = Math.min(
    LINE_LENGTHS[currentLineIndex],
    Math.max(0, cycleTick - LINE_CYCLE_STARTS[currentLineIndex]),
  );

  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden bg-[#050816] text-white"
    >
      {/* Decorative glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-pink-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
        {/* Left: intro */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-500/15 px-4 py-1.5 text-sm font-semibold text-purple-300 ring-1 ring-purple-400/30">
            <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />
            <Terminal className="h-4 w-4" aria-hidden />
            <span
              key={statusIndex}
              className="status-word inline-block min-w-20 text-left"
              style={{ animation: "status-word 2s ease-in-out infinite" }}
            >
              {STATUS_WORDS[statusIndex]}
            </span>
          </span>

          <h1 className="mt-5 text-5xl leading-tight font-extrabold md:text-6xl">
            Hi, I&apos;m Rishika
            <br />
            Bhowmick
            <br />
            <span className="bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Welcome to My Portfolio
            </span>
          </h1>

          {/* Terminal chip */}
          <div className="mx-auto mt-6 max-w-md rounded-xl border border-white/10 bg-white/5 p-4 text-left font-mono text-sm shadow-lg lg:mx-0">
            <div className="mb-2 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              <span className="ml-2 text-xs text-slate-400">terminal</span>
            </div>
            <p className="min-h-5">
              <span className="text-purple-300">$</span>{" "}
              {TERMINAL_LINES[currentLineIndex].map(
                (segment, segmentIndex) => {
                  const text = segment.text.slice(
                    0,
                    Math.max(
                      0,
                      currentLineTyped -
                        SEGMENT_STARTS[currentLineIndex][segmentIndex],
                    ),
                  );
                  return text ? (
                    <span key={segment.text} className={segment.className}>
                      {text}
                    </span>
                  ) : null;
                },
              )}{" "}
              <span className="animate-pulse text-slate-300">|</span>
            </p>
          </div>

          <div className="mx-auto mt-6 max-w-xl text-left lg:mx-0">
            <p className="leading-relaxed text-slate-300">
              Hello! I&apos;m Rishika Bhowmick, a Computer Science postgraduate
              student with a passion for technology, problem-solving, and
              continuous learning.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-linear-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
              >
                <a href="#contact">
                  Get in Touch
                  <ArrowRight />
                </a>
              </Button>
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-pink-400 hover:text-pink-400"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <a
                href="/Rishika-Bhowmick-CV.pdf"
                target="_blank"
                rel="noreferrer noopener"
              >
                <FileText />
                Get My CV
              </a>
            </Button>
          </div>
        </div>

        {/* Right: photo */}
        <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
          <div className="absolute inset-0 rounded-full bg-linear-to-tr from-purple-600/40 via-pink-500/30 to-purple-600/40 blur-2xl" />
          <div className="relative h-full w-full overflow-hidden rounded-full shadow-2xl ring-4 ring-white/10">
            {photoError ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-linear-to-br from-purple-600 to-pink-500">
                <GraduationCap className="h-16 w-16 text-white/80" aria-hidden />
                <span className="text-6xl font-extrabold text-white">RB</span>
              </div>
            ) : (
              <Image
                src="/my-photo.jpg"
                alt="Photo of Rishika Bhowmick"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[center_18%]"
                onError={() => setPhotoError(true)}
              />
            )}
          </div>

          {/* Floating badges */}
          <span className="absolute top-8 -left-2 hidden h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-900/90 shadow-lg sm:flex">
            <Coffee className="h-5 w-5 text-green-400" aria-hidden />
          </span>
          <span className="absolute bottom-10 -left-3 hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-900/90 shadow-lg sm:flex">
            <Terminal className="h-4 w-4 text-purple-400" aria-hidden />
          </span>
          <span className="absolute -right-2 bottom-6 flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-r from-purple-500 to-pink-500 shadow-lg ring-4 ring-[#050816]">
            <Code className="h-5 w-5 text-white" aria-hidden />
          </span>
        </div>
      </div>

    </section>
  );
}
