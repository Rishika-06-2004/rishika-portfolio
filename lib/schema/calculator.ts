import z from "zod";

export const calculatorSchema = z
  .object({
    num1: z.coerce.number(),
    num2: z.coerce.number(),
    operator: z.enum(["+", "-", "*", "/", "%"]),
  })
  .refine(
    (data) => {
      if ((data.operator === "/" || data.operator === "%") && data.num2 === 0) {
        return false;
      }
      return true;
    },
    {
      message: "Cannot divide by zero",
      path: ["num2"],
    },
  );
export type CalculatorInputType = z.infer<typeof calculatorSchema>;
