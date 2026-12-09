"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppForm } from "@/lib/form";
import { calculatorSchema } from "@/lib/schema/calculator";
import { FieldGroup } from "@/components/ui/field";
import { ArrowLeft, Calculator } from "lucide-react";
import Link from "next/link";
import SectionBackground from "@/components/common/section-background";

const operatorSymbol = (operator: string) =>
  operator === "*" ? "×" : operator === "/" ? "÷" : operator;

export default function MyCalculator() {
  const [result, setResult] = useState<number | null>(null);
  const [expression, setExpression] = useState("");

  const form = useAppForm({
    validators: {
      onSubmit: calculatorSchema,
    },
    defaultValues: {
      num1: 0,
      num2: 0,
      operator: "+",
    },
    onSubmit: async ({ value }) => {
      const { operator, num1, num2 } = value;
      let computed = 0;

      switch (operator) {
        case "+":
          computed = num1 + num2;
          break;
        case "-":
          computed = num1 - num2;
          break;
        case "*":
          computed = num1 * num2;
          break;
        case "/":
          computed = num1 / num2;
          break;
        case "%":
          computed = num1 % num2;
          break;
      }

      setResult(computed);
      setExpression(
        `${num1} ${operatorSymbol(operator)} ${num2} = ${Number(computed.toFixed(4))}`,
      );
    },
  });

  return (
    <div className="relative min-h-screen overflow-hidden px-5 py-16">
      <SectionBackground />
      <div className="relative mx-auto w-full max-w-lg">
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-pink-400"
        >
          <ArrowLeft className="h-4 w-4" />
          All tools
        </Link>

        <Card className="mt-6 border-white/10 bg-white/5 text-white backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-purple-500 to-pink-500">
                <Calculator className="h-5 w-5" aria-hidden />
              </span>
              My Calculator
            </CardTitle>

            <div className="mt-4 rounded-xl border border-white/10 bg-black/40 p-5 text-right">
              <p className="min-h-5 font-mono text-sm break-all text-slate-400">
                {expression || "Enter two numbers and an operator"}
              </p>
              <p className="mt-1 font-mono text-4xl font-bold break-all text-white">
                {result !== null ? Number(result.toFixed(4)) : "0"}
              </p>
            </div>
          </CardHeader>

          <CardContent>
            <form
              className="flex flex-col justify-center gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                form.handleSubmit();
              }}
            >
              <FieldGroup>
                <form.AppField name="num1">
                  {(field) => (
                    <field.FormNumberField
                      label="First Number"
                      placeholder="Enter first number"
                    />
                  )}
                </form.AppField>

                <form.AppField name="num2">
                  {(field) => (
                    <field.FormNumberField
                      label="Second Number"
                      placeholder="Enter second number"
                    />
                  )}
                </form.AppField>

                <form.AppField name="operator">
                  {(field) => (
                    <field.FormSelectField
                      label="Select Operator"
                      options={[
                        { label: "+  Addition", value: "+" },
                        { label: "−  Subtraction", value: "-" },
                        { label: "×  Multiplication", value: "*" },
                        { label: "÷  Division", value: "/" },
                        { label: "%  Remainder", value: "%" },
                      ]}
                    />
                  )}
                </form.AppField>
              </FieldGroup>

              <Button
                type="submit"
                size="lg"
                className="mt-2 bg-linear-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
              >
                Calculate
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
