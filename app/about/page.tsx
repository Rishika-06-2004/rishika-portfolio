"use client";
import FooterSection from "@/components/common/footer";
import HeaderSection from "@/components/common/header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const faqs = [
  {
    value: "myself",
    question: "Who are you?",
    answer:
      "I am Rishika Bhowmick, an M.Sc. Computer Science student at the University of Calcutta (Technology Campus, Salt Lake, Kolkata) with strong analytical and problem-solving abilities, supported by solid foundations in programming, data structures, algorithms, and database systems.",
  },
  {
    value: "cs",
    question: "Why did you choose Computer Science ?",
    answer: "I enjoy solving problems and building things with technologies.",
  },
  {
    value: "hobby",
    question: "What is your hobby ?",
    answer: (
      <>
        My hobby is drawing. I enjoy creating pencil sketches and creative
        artworks. You can view my artwork in my{" "}
        <Link href="/gallery" className="text-violet-900">
          Gallery Page
        </Link>
      </>
    ),
  },
  {
    value: "projects",
    question: "What type of projects do you like to built ?",
    answer: (
      <>
        I like building creative and useful applications — from a Generative
        AI (RAG) study assistant and a machine learning grade-prediction
        model to full-stack web apps like CareerBridge. See them all in my{" "}
        <Link href="/#projects" className="text-violet-900">
          Projects section
        </Link>
        .
      </>
    ),
  },
  {
    value: "goals",
    question: "What are your future goals ?",
    answer:
      "I want to improve my skills in computer science and work on innovative technology projects.",
  },
  {
    value: "interest",
    question: "Are you open to collaboration or projects ?",
    answer:
      "Yes, I am always interested in learning and collaborating on creative projects.",
  },
];

export default function FAQ() {
  return (
    <div className="flex justify-center items-center flex-col my-20">
      <Card
        className="w-full max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl
                       transition-transform 
                       duration-300 hover:scale-105
                       bg-linear-to-r from-cyan-600 via-pink-400 to-cyan-500 text-black
                       dark:bg-linear-to-r dark:from-green-950 dark:via-blue-800 dark:to-green-900 dark:text-yellow-200
                       relative items-center"
      >
        <CardHeader>
          <CardTitle>FAQ</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion
            type="single"
            collapsible
            defaultValue="about"
            className="max-w-lg"
          >
            {faqs.map((faq) => (
              <AccordionItem key={faq.value} value={faq.value}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
