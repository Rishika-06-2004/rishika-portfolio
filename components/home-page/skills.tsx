import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDownIcon } from "lucide-react";
type SkillCategory = {
  name: string;
  skills: string[];
};
export default function SkillsSection() {
  const skillCategories: SkillCategory[] = [
    {
      name: "Programming Languages",
      skills: ["C", "C++", "Python", "Java"],
    },
    {
      name: "Fronted and Backend Skills",
      skills: ["HTML", "CSS", "JavaScript", "React", "SQL"],
    },
  ];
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
          Programming languages and technical skills.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p className="mb-7">
          Skilled in programming languages and frontend development, with basic
          knowledge of backend technologies and databases.
        </p>
        <Collapsible className="rounded-md data-[state=open]:bg-muted">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="group w-full">
              Click to view
              <ChevronDownIcon className="ml-auto group-data-[state=open]:rotate-180" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="flex flex-col items-stretch gap-2 p-2.5 pt-0 text-sm">
            <div className="mt-3 space-y-1 text-md bg-yellow-100 text-pink-800 dark:bg-green-900 dark:text-pink-400">
              {skillCategories.map((skillCategory) => (
                <div key={skillCategory.name}>
                  <h3 className="font-semibold mt-2">
                    {skillCategory.name}
                  </h3>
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
