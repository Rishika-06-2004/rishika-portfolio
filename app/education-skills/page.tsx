import EducationSection from "@/components/home-page/education";
import SkillsSection from "@/components/home-page/skills";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education & Skills - Rishika Bhowmick",
  description:
    "Education and technical skills of Rishika Bhowmick, M.Sc. Computer Science student at the University of Calcutta.",
};

export default function EducationSkillsPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#050816,#0b1026,#120a2e)] pb-10">
      <section className="mx-auto w-full max-w-6xl px-5 py-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          <EducationSection />
          <SkillsSection />
        </div>
      </section>
    </div>
  );
}
