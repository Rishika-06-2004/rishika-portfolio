"use client";
import { useState } from "react";
import { useAppForm } from "@/lib/form";
import { unitConversionSchema } from "@/lib/schema/temperature-unit-conversion";
import { FieldGroup } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { ArrowLeft, ArrowRight, Thermometer } from "lucide-react";
import Link from "next/link";
import SectionBackground from "@/components/common/section-background";

const unitSymbol = (unit: string) =>
  unit === "Celsius" ? "°C" : unit === "Fahrenheit" ? "°F" : "K";

export default function UnitConversion() {
  const [result, setResult] = useState<{ value: number; unit: string } | null>(
    null,
  );
  const [inputSummary, setInputSummary] = useState("");

  const form = useAppForm({
    validators: {
      onSubmit: unitConversionSchema,
    },
    defaultValues: {
      temp: 0,
      fromUnit: "Celsius",
      toUnit: "Fahrenheit",
    },
    onSubmit: async ({ value }) => {
      const { temp, fromUnit, toUnit } = value;
      const temperature = Number(value.temp);
      let temperatureConverted = temp;
      if (fromUnit === "Celsius" && toUnit === "Fahrenheit") {
        temperatureConverted = (temperature * 9) / 5 + 32;
      } else if (fromUnit === "Celsius" && toUnit === "Kelvin") {
        temperatureConverted = temperature + 273.15;
      } else if (fromUnit === "Fahrenheit" && toUnit === "Celsius") {
        temperatureConverted = ((temperature - 32) * 5) / 9;
      } else if (fromUnit === "Fahrenheit" && toUnit === "Kelvin") {
        temperatureConverted = ((temperature - 32) * 5) / 9 + 273.15;
      } else if (fromUnit === "Kelvin" && toUnit === "Celsius") {
        temperatureConverted = temperature - 273.15;
      } else if (fromUnit === "Kelvin" && toUnit === "Fahrenheit") {
        temperatureConverted = ((temperature - 273.15) * 9) / 5 + 32;
      }
      setResult({ value: temperatureConverted, unit: toUnit });
      setInputSummary(
        `${Number(temperature.toFixed(2))}${unitSymbol(fromUnit)} to ${unitSymbol(toUnit)}`,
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

        <form
          className="mt-6"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-purple-500 to-pink-500">
                  <Thermometer className="h-5 w-5" aria-hidden />
                </span>
                Temperature Converter
              </CardTitle>
              <CardDescription className="text-slate-400">
                Convert between Celsius, Fahrenheit and Kelvin with ease.
              </CardDescription>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-black/40 p-5">
                <div className="text-center">
                  <p className="text-xs tracking-wide text-slate-400 uppercase">
                    {inputSummary ? inputSummary.split(" to ")[0] : "From"}
                  </p>
                  <ArrowRight className="mx-auto mt-1 hidden h-4 w-4 text-slate-500" />
                </div>
                <ArrowRight className="h-5 w-5 text-pink-400" aria-hidden />
                <div className="text-center">
                  <p className="font-mono text-2xl font-bold break-all text-white">
                    {result
                      ? `${result.value.toFixed(2)}${unitSymbol(result.unit)}`
                      : "0.00"}
                  </p>
                  <p className="text-xs text-slate-400">
                    {result ? unitSymbol(result.unit) : "Result"}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <FieldGroup>
                <form.AppField name="temp">
                  {(field) => (
                    <field.FormNumberField
                      label="Temperature"
                      placeholder="Enter the temperature"
                    />
                  )}
                </form.AppField>

                <form.AppField name="fromUnit">
                  {(field) => (
                    <field.FormSelectField
                      label="From Unit"
                      options={[
                        { label: "Celsius (°C)", value: "Celsius" },
                        { label: "Fahrenheit (°F)", value: "Fahrenheit" },
                        { label: "Kelvin (K)", value: "Kelvin" },
                      ]}
                    />
                  )}
                </form.AppField>

                <form.AppField name="toUnit">
                  {(field) => (
                    <field.FormSelectField
                      label="To Unit"
                      options={[
                        { label: "Celsius (°C)", value: "Celsius" },
                        { label: "Fahrenheit (°F)", value: "Fahrenheit" },
                        { label: "Kelvin (K)", value: "Kelvin" },
                      ]}
                    />
                  )}
                </form.AppField>
              </FieldGroup>

              <Button
                type="submit"
                size="lg"
                className="mt-4 w-full bg-linear-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
              >
                Convert
              </Button>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
