import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { education } from "@/lib/portfolio-data";
import { ChevronDownIcon } from "lucide-react";
import Image from "next/image";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export default function EducationSection() {
  return (
    <Card className="mx-auto w-full max-w-lg transition-transform duration-300 hover:scale-105">
      <Image
        width={875}
        height={656}
        src="/education.jpg"
        alt="Education"
        className="w-full h-68 object-cover rounded-t-xl"
      />

      <CardHeader>
        <CardTitle className="text-xl text-pink-800">Education</CardTitle>
        <CardDescription>
          Details of my academic journey and achievements.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-7">
          M.Sc. Computer Science (Pursuing) at the University of Calcutta, and
          B.Sc. Computer Science graduate (CGPA: 8.25) from Bijoy Krishna
          Girls&apos; College, Howrah.
        </p>
        <Collapsible className="rounded-md data-[state=open]:bg-muted">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="group w-full">
              Click to view my complete education details
              <ChevronDownIcon className="ml-auto group-data-[state=open]:rotate-180" />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="flex flex-col items-start gap-2 p-2.5 pt-0 text-sm">
            <div className="mt-3 w-full space-y-3 text-left text-md bg-yellow-100 text-pink-800 dark:bg-green-900 dark:text-pink-400 p-3 rounded-md">
              {education.map((entry) => (
                <div key={entry.degree}>
                  <p className="font-semibold">
                    {entry.degree}
                    {entry.score ? ` — ${entry.score}` : ""}
                  </p>
                  <p>{entry.institution}</p>
                  {entry.detail && <p>{entry.detail}</p>}
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}
