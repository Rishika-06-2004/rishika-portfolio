"use client";
import EducationSection from "@/components/home-page/education";
import Hero from "@/components/home-page/hero";
import ProjectsSection from "@/components/home-page/projects";
import SkillsSection from "@/components/home-page/skills";
import Link from "next/link";
import { Card } from "@/components/ui/card";
export default function MyWeb() {
  return (
    <div
      className="min-h-screen
                  bg-[linear-gradient(180deg,#ff9a9e,#fecfef,#ffc1e3,#00ffff,#00ced1,#40e0d0,#ff1493,#ff69b4,#ff85c1)]
                  bg-size-[100%_300%]
                  bg-fixed
                  dark:bg-[linear-gradient(90deg,#8b5cf6,#6b7280,#1e3a8a)]
                  dark:bg-size-[100%_300%]
                  dark:bg-fixed"
    >
      <Hero />
      {/* ABOUT SECTION */}
      <section
        id="about"
        className="px-5 py-10 text-center flex flex-col gap-10 scroll-mt-20"
      >
        <EducationSection />
        <SkillsSection />
      </section>
      {/* PROJECTS SECTION */}
      <section className="px-5 pb-10">
        <ProjectsSection />
      </section>
      <Card className="mx-auto mb-10 w-full bg-red-300 dark:bg-blue-300 max-w-lg transition-transform duration-300 hover:scale-105">
        <Link
          href="/about"
          className="text-violet-900 dark:text-center dark:text-orange-800 text-center text-2xl underline"
        >
          Frequently asked questions
        </Link>
      </Card>
    </div>
  );
}
