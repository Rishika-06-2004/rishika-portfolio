"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppForm } from "@/lib/form";
import { calculatorSchema } from "@/lib/schema/calculator";
import { FieldGroup } from "@/components/ui/field";
import { CalculatorInputType } from "@/lib/schema/calculator";
export default function MyCalculator() {
  const [result, setResult] = useState(0);

  const form = useAppForm({
    validators: {
      onSubmit: calculatorSchema,
    },
    defaultValues: {
      num1: 0,
      num2: 0,
      operator: "+" as CalculatorInputType["operator"],
    },
    onSubmit: async ({ value }) => {
      const { operator } = value;
      const num1 = Number(value.num1);
      const num2 = Number(value.num2);
      switch (operator) {
        case "+":
          setResult(num1 + num2);
          break;
        case "-":
          setResult(num1 - num2);
          break;
        case "*":
          setResult(num1 * num2);
          break;
        case "/":
          setResult(num1 / num2);
          break;
        case "%":
          setResult(num1 % num2);
          break;
        default:
          setResult(0);
      }
    },
  });

  return (
    <div>
      <Card
        className="dark:bg-linear-to-r dark:from-blue-900 dark:to-cyan-900 dark:text-white 
      bg-linear-to-b from-purple-300 to-pink-400 text-black
      flex justify-center gap-3 flex-col mx-auto w-full max-w-lg mt-20"
      >
        <CardHeader>
          <CardTitle className="dark:text-red-300 text-green-900">
            My Calculator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex justify-center gap-3 flex-col"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <FieldGroup>
              <form.AppField name="num1">
                {(field) => (
                  <field.FormInputField
                    label="First Number"
                    type="number"
                    placeholder="Enter first number"
                  />
                )}
              </form.AppField>

              <form.AppField name="num2">
                {(field) => (
                  <field.FormInputField
                    label="Second Number"
                    type="number"
                    placeholder="Enter second number"
                  />
                )}
              </form.AppField>

              <form.AppField name="operator">
                {(field) => (
                  <field.FormSelectField
                    label="Select Operator"
                    options={[
                      { label: "+", value: "+" },
                      { label: "-", value: "-" },
                      { label: "*", value: "*" },
                      { label: "/", value: "/" },
                      { label: "%", value: "%" },
                    ]}
                  />
                )}
              </form.AppField>
            </FieldGroup>

            <Button type="submit" className="bg-linear-to-r from-green-400">
              Submit
            </Button>
          </form>
          <div>Result: {result}</div>
        </CardContent>
      </Card>
    </div>
  );
}
