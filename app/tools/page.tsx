import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Calculator, Thermometer } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import SectionBackground from "@/components/common/section-background";

export const metadata: Metadata = {
  title: "Tools - Rishika Bhowmick",
  description: "Small utilities built by Rishika Bhowmick.",
};

const tools = [
  {
    title: "Calculator",
    description:
      "Add, subtract, multiply, divide and find remainders of two numbers.",
    href: "/tools/calculator",
    icon: Calculator,
    tags: ["Arithmetic", "+ − × ÷ %"],
  },
  {
    title: "Temperature Converter",
    description:
      "Convert between Celsius, Fahrenheit and Kelvin instantly.",
    href: "/tools/temperature-unit-conversion",
    icon: Thermometer,
    tags: ["Celsius", "Fahrenheit", "Kelvin"],
  },
];

export default function ToolsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden pb-16">
      <SectionBackground />
      <div className="relative mx-auto w-full max-w-6xl px-5 py-14">
        <h1 className="text-3xl font-bold text-white md:text-4xl">My Tools</h1>
        <span className="mt-3 block h-1 w-16 rounded-full bg-linear-to-r from-purple-500 to-pink-500" />
        <p className="mt-4 max-w-xl leading-relaxed text-slate-400">
          Small utilities I built while learning web development. Pick one to
          try it.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-xl focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:outline-none"
              >
                <Card className="h-full border-white/10 bg-white/5 text-white backdrop-blur transition-all duration-300 group-hover:-translate-y-1 group-hover:border-pink-400/50 group-hover:bg-white/10">
                  <CardHeader>
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-purple-600 to-pink-600 ring-1 ring-white/25 shadow-lg">
                      <Icon
                        className="h-6 w-6 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
                        strokeWidth={2.4}
                        aria-hidden
                      />
                    </span>
                    <CardTitle className="text-xl text-white">
                      {tool.title}
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {tool.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-pink-400/25 bg-pink-500/10 px-2.5 py-1 text-xs font-medium text-pink-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-pink-400">
                      Open tool
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
