import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  BookOpen,
  ChevronDownIcon,
  Code,
  Database,
  Monitor,
  Wrench,
  type LucideIcon,
} from "lucide-react";
type SkillCategory = {
  name: string;
  skills: string[];
  icon: LucideIcon;
};
export default function SkillsSection() {
  const skillCategories: SkillCategory[] = [
    {
      name: "Programming Languages",
      skills: ["C", "C++", "Python", "Java", "JavaScript", "TypeScript"],
      icon: Code,
    },
    {
      name: "Frontend",
      skills: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
      icon: Monitor,
    },
    {
      name: "Backend & Databases",
      skills: ["REST APIs", "PostgreSQL", "SQL", "DBMS"],
      icon: Database,
    },
    {
      name: "Tools & Platforms",
      skills: ["Git", "GitHub"],
      icon: Wrench,
    },
    {
      name: "Fundamentals",
      skills: ["Data Structures", "Algorithms", "OOP"],
      icon: BookOpen,
    },
  ];
  const marqueeRows = [
    { skills: skillCategories[0].skills, animation: "marquee-left" },
    {
      skills: [...skillCategories[1].skills, ...skillCategories[2].skills],
      animation: "marquee-right",
    },
    {
      skills: [...skillCategories[3].skills, ...skillCategories[4].skills],
      animation: "marquee-slow",
    },
  ];
  return (
    <Card className="flex h-full w-full flex-col overflow-hidden border-white/10 bg-[#0b1026]/90 text-slate-100 transition-transform duration-300 hover:scale-[1.02]">
      <div className="relative h-52 overflow-hidden rounded-t-xl bg-[linear-gradient(160deg,#0b1026,#241045_55%,#3b1140)]">
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="animate-float-slower absolute -top-14 right-0 h-40 w-40 rounded-full bg-pink-600/25 blur-3xl" />
        <div className="animate-float-slow absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-purple-600/30 blur-3xl" />
        <p className="absolute top-4 left-5 font-mono text-xs tracking-wider text-pink-200/80">
          $ skills --list
        </p>
        <div className="absolute inset-x-0 top-12 space-y-3">
          {marqueeRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={`marquee-row flex w-max gap-2 pl-2 ${row.animation}`}
            >
              {[...row.skills, ...row.skills, ...row.skills, ...row.skills].map(
                (skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-full border border-pink-400/25 bg-white/10 px-3 py-1 text-xs font-medium whitespace-nowrap text-pink-100 backdrop-blur"
                  >
                    {skill}
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      <CardHeader>
        <CardTitle className="text-xl text-pink-600 dark:text-pink-300">Skills</CardTitle>
        <CardDescription>
          Programming languages and technical skills.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <p className="mb-7">
          Skilled in programming languages and frontend development, with basic
          knowledge of backend technologies and databases.
        </p>
        <Collapsible className="mt-auto rounded-md data-[state=open]:bg-white/5">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="group w-full">
              Click to view
              <ChevronDownIcon className="ml-auto group-data-[state=open]:rotate-180" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="flex flex-col items-stretch gap-2 p-2.5 pt-0 text-sm">
            <div className="mt-3 grid gap-4 rounded-xl border border-pink-300/40 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 p-4 dark:border-pink-400/20 sm:grid-cols-2">
              {skillCategories.map((skillCategory) => {
                const Icon = skillCategory.icon;
                return (
                  <div key={skillCategory.name}>
                    <h3 className="flex items-center gap-2 font-semibold text-pink-700 dark:text-pink-300">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden />
                      {skillCategory.name}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {skillCategory.skills.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-pink-300/50 bg-white/70 px-2.5 py-1 text-xs font-medium text-slate-800 shadow-sm dark:border-pink-400/25 dark:bg-white/10 dark:text-slate-100"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}
