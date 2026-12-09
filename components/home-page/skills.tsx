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
  coreCompetencies,
  profile,
  skillCategories,
} from "@/lib/portfolio-data";
import { ChevronDownIcon } from "lucide-react";
import Image from "next/image";

export default function SkillsSection() {
  return (
    <Card className="mx-auto w-full max-w-lg transition-transform duration-300 hover:scale-105">
      <Image
        width={1000}
        height={600}
        src="/skill.png"
        alt="Skills"
        className="w-full h-85 object-cover rounded-t-xl"
      />

      <CardHeader>
        <CardTitle className="text-xl text-pink-800">Skills</CardTitle>
        <CardDescription>
          Core competencies, technical skills and languages.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="mb-7 text-left">
          <h3 className="mb-2 font-semibold text-pink-800 dark:text-pink-300">
            Core Competencies
          </h3>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {coreCompetencies.map((competency) => (
              <li key={competency}>{competency}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <span className="font-semibold">Languages: </span>
            {profile.languages
              .map((language) => `${language.name} (${language.level})`)
              .join(", ")}
          </p>
        </div>
        <Collapsible className="rounded-md data-[state=open]:bg-muted">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="group w-full">
              Click to view my technical skills
              <ChevronDownIcon className="ml-auto group-data-[state=open]:rotate-180" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="flex flex-col items-stretch gap-2 p-2.5 pt-0 text-sm">
            <div className="mt-3 space-y-3 bg-yellow-100 p-3 text-left text-md text-pink-800 dark:bg-green-900 dark:text-pink-400 rounded-md">
              {skillCategories.map((skillCategory) => (
                <div key={skillCategory.name}>
                  <h3 className="font-semibold">{skillCategory.name}</h3>
                  <ul className="ml-5 list-disc">
                    {skillCategory.skills.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}
