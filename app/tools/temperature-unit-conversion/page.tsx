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
  CardFooter,
} from "@/components/ui/card";
export default function UnitConversion() {
  const [result, setResult] = useState<{ value: number; unit: string } | null>(
    null,
  );

  const form = useAppForm({
    validators: {
      onSubmit: unitConversionSchema,
    },
    defaultValues: {
      temp: 0,
      fromUnit: "",
      toUnit: "",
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
    },
  });
  return (
    <div className="">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <Card
          className="mx-auto w-full max-w-lg mt-10 mb-10 px-6
                      bg-linear-to-r from from-yellow-200 via-gray-200 to-pink-200 text-black
                      dark:bg-linear-to-r dark:from-purple-900 dark:via-gray-700 dark:to-violet-900 dark:text-white"
        >
          <CardHeader>
            <CardTitle>Temperature Conversion</CardTitle>
            <CardDescription>
              Convert Units with ease! <br />
              Example: "Fahrenheit" to "Celsius"
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <form.AppField name="temp">
                {(field) => (
                  <field.FormInputField
                    label="Temperature"
                    type="number"
                    placeholder="Enter the temperature"
                  />
                )}
              </form.AppField>

              <form.AppField name="fromUnit">
                {(field) => (
                  <field.FormSelectField
                    label="From Unit"
                    options={[
                      { label: "Celsius", value: "Celsius" },
                      { label: "Fahrenheit", value: "Fahrenheit" },
                      { label: "Kelvin", value: "Kelvin" },
                    ]}
                  />
                )}
              </form.AppField>

              <form.AppField name="toUnit">
                {(field) => (
                  <field.FormSelectField
                    label="To Unit"
                    options={[
                      { label: "Celsius", value: "Celsius" },
                      { label: "Fahrenheit", value: "Fahrenheit" },
                      { label: "Kelvin", value: "Kelvin" },
                    ]}
                  />
                )}
              </form.AppField>
            </FieldGroup>
            <br />
            <Button
              type="submit"
              className="bg-linear-to-r from-green-400 mx-auto"
            >
              Submit
            </Button>
          </CardContent>
          <CardFooter>
            Result:{" "}
            {result
              ? `${result.value.toFixed(2)} ${result.unit === "Celsius" ? "°C" : result.unit === "Fahrenheit" ? "°F" : "K"}`
              : " "}
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
