"use client";
import EducationSection from "@/components/home-page/education";
import FAQSection from "@/components/home-page/faq";
import Hero from "@/components/home-page/hero";
import ProjectsSection from "@/components/home-page/projects";
import SkillsSection from "@/components/home-page/skills";
import {
  Code2,
  GraduationCap,
  MapPin,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const quickFacts: { label: string; value: string; icon: LucideIcon }[] = [
  {
    label: "Studying",
    value: "M.Sc. Computer Science · University of Calcutta",
    icon: GraduationCap,
  },
  {
    label: "Location",
    value: "Howrah, West Bengal, India",
    icon: MapPin,
  },
  {
    label: "Interests",
    value: "AI, Machine Learning & Cybersecurity",
    icon: Sparkles,
  },
  {
    label: "Currently learning",
    value: "React, Next.js, APIs & Databases",
    icon: Code2,
  },
];

const aboutTags = [
  "Web Development",
  "Artificial Intelligence",
  "Machine Learning",
  "Cybersecurity",
];

export default function MyWeb() {
  return (
    <div className="min-h-screen bg-[#050816]">
      <Hero />

      {/* ABOUT → FAQ: layered innovative background */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="animate-aurora pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,#04060f,#0e0722_20%,#1e0b3e_45%,#0c0620_70%,#290a2e)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_8%,rgba(168,85,247,0.18),transparent_42%),radial-gradient(circle_at_85%_25%,rgba(236,72,153,0.12),transparent_45%),radial-gradient(circle_at_50%_95%,rgba(99,102,241,0.16),transparent_50%)]"
        />
        <div
          aria-hidden
          className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_45%)]"
        />
        <div
          aria-hidden
          className="bg-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,transparent_35%,black)]"
        />
        <div
          aria-hidden
          className="animate-float-slow pointer-events-none absolute -top-24 -left-28 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl"
        />
        <div
          aria-hidden
          className="animate-float-slower pointer-events-none absolute top-1/3 -right-28 h-96 w-96 rounded-full bg-pink-600/15 blur-3xl"
        />
        <div
          aria-hidden
          className="animate-float-slow pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-400/60 to-transparent"
        />

        <div className="relative">
          {/* ABOUT ME SECTION */}
          <section
            id="about"
            className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-16"
          >
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.5fr]">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-purple-500/15 px-4 py-1.5 text-sm font-semibold text-purple-300 ring-1 ring-purple-400/30">
                  <Sparkles className="h-4 w-4" aria-hidden />
                  About Me
                </p>
                <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
                  A little about me
                </h2>
                <span className="mt-3 block h-1 w-16 rounded-full bg-linear-to-r from-purple-500 to-pink-500" />

                <ul className="mt-6 space-y-3">
                  {quickFacts.map(({ label, value, icon: Icon }) => (
                    <li
                      key={label}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:border-pink-400/40 hover:bg-white/10"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-purple-500 to-pink-500">
                        <Icon className="h-4 w-4 text-white" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs tracking-wide text-slate-500 uppercase">
                          {label}
                        </span>
                        <span className="block text-sm font-medium text-slate-200">
                          {value}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur md:p-8">
                <p className="text-lg leading-relaxed text-white">
                  Hello! I&apos;m Rishika Bhowmick, a Computer Science
                  postgraduate student with a passion for technology,
                  problem-solving, and continuous learning.
                </p>
                <div className="mt-4 space-y-4 leading-relaxed text-slate-300">
                  <p>
                    I have a background in web development and enjoy building
                    creative, user-friendly, and functional web applications.
                    My academic journey has also sparked an interest in
                    emerging technologies, particularly Artificial
                    Intelligence, Machine Learning, and Cybersecurity.
                  </p>
                  <p>
                    I love exploring new technologies, developing practical
                    projects, and improving my technical skills. I believe in
                    learning by doing and turning ideas into meaningful
                    solutions.
                  </p>
                  <p>
                    I&apos;m currently looking for opportunities where I can
                    apply my knowledge, gain practical experience, collaborate
                    with others, and grow as a professional in the field of
                    Computer Science.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {aboutTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-pink-400/25 bg-pink-500/10 px-3 py-1 text-xs font-medium text-pink-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* EDUCATION & SKILLS SECTION */}
          <section
            id="education-skills"
            className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 pb-16"
          >
            <div className="grid items-stretch gap-8 lg:grid-cols-2">
              <EducationSection />
              <SkillsSection />
            </div>
          </section>

          {/* PROJECTS SECTION */}
          <ProjectsSection />

          {/* FAQ SECTION */}
          <FAQSection />
        </div>
      </div>
    </div>
  );
}
