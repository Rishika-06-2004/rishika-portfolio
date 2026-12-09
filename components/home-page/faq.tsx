import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Mail, MessageCircleQuestion } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    value: "myself",
    question: "Who are you?",
    answer:
      "I am Rishika Bhowmick, a Computer Science postgraduate student at the University of Calcutta with a passion for web development and creativity.",
  },
  {
    value: "cs",
    question: "Why did you choose Computer Science?",
    answer:
      "I enjoy solving problems and building things with technology. Computer Science lets me turn ideas into working software.",
  },
  {
    value: "hobby",
    question: "What is your hobby?",
    answer: (
      <>
        My hobby is drawing. I enjoy creating pencil sketches and creative
        artworks. You can view my artwork in my{" "}
        <Link href="/gallery" className="font-medium text-pink-400 underline">
          Gallery Page
        </Link>
        .
      </>
    ),
  },
  {
    value: "projects",
    question: "What type of projects do you like to build?",
    answer:
      "I like building creative and useful web applications — from full-stack apps to small tools like a calculator and a temperature converter.",
  },
  {
    value: "goals",
    question: "What are your future goals?",
    answer:
      "I want to keep improving my skills in computer science and work on innovative technology projects as a software developer.",
  },
  {
    value: "interest",
    question: "Are you open to collaboration or projects?",
    answer:
      "Yes, I am always interested in learning and collaborating on creative projects. Feel free to reach out by email.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 pb-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-purple-500/15 px-4 py-1.5 text-sm font-semibold text-purple-300 ring-1 ring-purple-400/30">
            <MessageCircleQuestion className="h-4 w-4" aria-hidden />
            FAQ
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Frequently Asked Questions
          </h2>
          <span className="mt-3 block h-1 w-16 rounded-full bg-linear-to-r from-purple-500 to-pink-500" />
          <p className="mt-4 leading-relaxed text-slate-400">
            A few quick answers about me, my studies and my work.
          </p>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-5">
            <p className="font-semibold text-white">Still curious?</p>
            <p className="mt-1 text-sm text-slate-400">
              I&apos;m happy to answer anything else by email.
            </p>
            <a
              href="mailto:rishikabhowmick06@gmail.com"
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-pink-400 transition-colors hover:text-pink-300"
            >
              <Mail className="h-4 w-4" aria-hidden />
              rishikabhowmick06@gmail.com
            </a>
          </div>
        </div>

        <Accordion type="single" collapsible className="flex flex-col gap-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.value}
              value={faq.value}
              className="rounded-xl border border-b-0 border-white/10 bg-white/5 px-4 transition-colors data-[state=open]:border-pink-400/40 data-[state=open]:bg-white/10"
            >
              <AccordionTrigger className="text-base text-white hover:no-underline">
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-pink-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-slate-300">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
