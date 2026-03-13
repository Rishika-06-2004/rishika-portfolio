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
} from "@/components/ui/collapsible"
import { ChevronDownIcon } from "lucide-react"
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
        <CardTitle className="text-xl text-pink-800 ">Education</CardTitle>
        <CardDescription>
          Details of my academic journey and achievements.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-7">Graduate in Computer Science and Currently pursuing M.Sc.</p>
          <Collapsible className="rounded-md data-[state=open]:bg-muted">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="group w-full">
           Click to view my complete education details
              <ChevronDownIcon className="ml-auto group-data-[state=open]:rotate-180" />
            </Button>
            </CollapsibleTrigger>
             <CollapsibleContent className="flex flex-col items-start gap-2 p-2.5 pt-0 text-sm">
              <div className="mt-3 space-y-1 text-md bg-yellow-100 text-pink-800 dark:bg-green-900 dark:text-pink-400">
               <p>10th - Bantra Bidhubhusan Pal Chowdhury Girls' High School</p>
               <p>12th - Tarasundari Balika Vidyabhaban</p>
               <p>B.Sc. Computer Science - Bijoy Krishna Girls' College</p>
               <p>
                 M.Sc. Computer Science - University of Calcutta (Currently
                 Pursuing)
               </p>
              </div>
            </CollapsibleContent>
          </Collapsible>
      </CardContent>
    </Card>
  );
}
