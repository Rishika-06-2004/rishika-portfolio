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
import { ChevronDownIcon, GraduationCap } from "lucide-react";

type EducationEntry = {
  stage: string;
  institution: string;
  badge?: string;
};

const educationEntries: EducationEntry[] = [
  {
    stage: "10th",
    institution: "Bantra Bidhubhusan Pal Chowdhury Girls' High School",
  },
  {
    stage: "12th",
    institution: "Tarasundari Balika Vidyabhaban",
  },
  {
    stage: "B.Sc. Computer Science",
    institution: "Bijoy Krishna Girls' College",
  },
  {
    stage: "M.Sc. Computer Science",
    institution: "University of Calcutta",
    badge: "Currently Pursuing",
  },
];

export default function EducationSection() {
  return (
    <Card className="flex h-full w-full flex-col overflow-hidden border-white/10 bg-[#0b1026]/90 text-slate-100 transition-transform duration-300 hover:scale-[1.02]">
      <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-t-xl bg-[linear-gradient(160deg,#0b1026,#241045_55%,#3b1140)]">
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="animate-float-slow absolute -top-16 -left-10 h-40 w-40 rounded-full bg-purple-600/30 blur-3xl" />
        <div className="animate-float-slower absolute -right-10 -bottom-16 h-44 w-44 rounded-full bg-pink-600/25 blur-3xl" />

        {/* dotted arc path */}
        <svg
          aria-hidden
          viewBox="0 0 240 90"
          className="absolute inset-x-0 bottom-3 mx-auto h-20 w-60 text-white/25"
        >
          <path
            d="M10 80 C 60 10, 120 10, 120 45 C 120 80, 180 80, 230 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="2 6"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative flex h-24 w-24 items-center justify-center">
          <div className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,#a855f7,#ec4899,transparent)] opacity-90 blur-[2px]" />
          <div className="absolute inset-[3px] rounded-full bg-[#0b1026]" />
          <div className="absolute inset-[8px] rounded-full border border-white/10 bg-white/5 backdrop-blur" />
          <GraduationCap className="relative h-10 w-10 text-white" aria-hidden />
        </div>

        <span className="absolute top-5 left-5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
          M.Sc. CS
        </span>
        <span className="absolute top-7 right-5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
          B.Sc. CS · CGPA 8.25
        </span>
        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
          University of Calcutta
        </span>
      </div>

      <CardHeader>
        <CardTitle className="text-xl text-pink-600 dark:text-pink-300">
          Education
        </CardTitle>
        <CardDescription>
          Details of my academic journey and achievements.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <p className="mb-7">
          Graduate in Computer Science and Currently pursuing M.Sc.
        </p>
        <Collapsible className="mt-auto rounded-md data-[state=open]:bg-white/5">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="group w-full">
              Click to view my complete education details
              <ChevronDownIcon className="ml-auto group-data-[state=open]:rotate-180" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="flex flex-col items-stretch gap-2 p-2.5 pt-0 text-sm">
            <div className="mt-3 w-full rounded-xl border border-pink-300/40 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 p-4 dark:border-pink-400/20">
              {educationEntries.map((entry, index) => (
                <div key={entry.stage} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-sm">
                      <GraduationCap className="h-4 w-4" aria-hidden />
                    </span>
                    {index < educationEntries.length - 1 && (
                      <span className="w-px flex-1 bg-gradient-to-b from-purple-400/60 to-pink-400/60" />
                    )}
                  </div>
                  <div className="pb-5">
                    <p className="font-semibold text-slate-800 dark:text-slate-100">
                      {entry.stage}
                      {entry.badge && (
                        <span className="ml-2 rounded-full bg-pink-500/15 px-2 py-0.5 text-xs font-medium text-pink-700 dark:text-pink-300">
                          {entry.badge}
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                      {entry.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}
