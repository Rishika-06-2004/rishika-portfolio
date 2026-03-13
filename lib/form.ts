import { createFormHook } from "@tanstack/react-form";
import { FormInputField } from "@/components/form/form-input-field";
import { createFormHookContexts } from "@tanstack/react-form";
import { FormSelectField } from "@/components/form/form-select-field";
import { FormNumberField } from "@/components/form/form-number-field";

export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts();

export const { useAppForm, withForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    FormInputField,
    FormSelectField,
    FormNumberField,
  },
  formComponents: {},
});
