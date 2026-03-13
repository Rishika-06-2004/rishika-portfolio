import z from "zod";
export const unitConversionSchema = z
  .object({
    temp: z.coerce.number(),
    fromUnit: z.enum(["Celsius", "Fahrenheit", "Kelvin"]),
    toUnit: z.enum(["Celsius", "Fahrenheit", "Kelvin"]),
  })
  .refine((data) => data.fromUnit !== data.toUnit, {
    message: "From unit and to unit must be different",
    path: ["toUnit"],
  });
export type UnitConversionInputType = z.infer<typeof unitConversionSchema>;
