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
    <Card className="flex h-full w-full flex-col overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
      <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-t-xl bg-[linear-gradient(135deg,#4c1d95,#7c3aed_45%,#ec4899)]">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-white/15 blur-2xl" />
        <div className="absolute -right-8 -bottom-12 h-36 w-36 rounded-full bg-pink-300/25 blur-2xl" />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/25 bg-white/15 shadow-xl backdrop-blur">
          <GraduationCap className="h-10 w-10 text-white" aria-hidden />
        </div>

        <span className="absolute top-5 left-5 rounded-full border border-white/25 bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          M.Sc. CS
        </span>
        <span className="absolute top-8 right-5 rounded-full border border-white/25 bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          B.Sc. CS · CGPA 8.25
        </span>
        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/25 bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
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
        <Collapsible className="mt-auto rounded-md data-[state=open]:bg-muted">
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
