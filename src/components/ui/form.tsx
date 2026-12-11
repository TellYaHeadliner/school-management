"use client";

import * as React from "react";

import Box from "@mui/material/Box";
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues
} from "react-hook-form";

import { cn } from "@/lib/utils";

import { NativeLabel } from "./label";

const Form = FormProvider;

const FormFieldContext = React.createContext<string | null>(null);
const FormItemContext = React.createContext<string | null>(null);

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>(
  props: ControllerProps<TFieldValues, TName>
): React.JSX.Element => {
  return (
    <FormFieldContext.Provider value={props.name}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

function useFormField() {
  const name = React.useContext(FormFieldContext);
  const id = React.useContext(FormItemContext);
  const form = useFormContext();
  const formState = useFormState({ control: form?.control, name: name ?? undefined, exact: true });

  if (!name || !id) {
    throw new Error("Form helpers require a FormField and FormItem.");
  }

  return {
    id,
    name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...form.getFieldState(name, formState)
  };
}

function FormItem({ className, ...props }: React.ComponentProps<typeof Box>): React.JSX.Element {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={id}>
      <Box data-slot="form-item" className={cn("grid gap-2", className)} {...props} />
    </FormItemContext.Provider>
  );
}

function FormLabel({
  className,
  ...props
}: React.ComponentProps<typeof NativeLabel>): React.JSX.Element {
  const { error, formItemId } = useFormField();

  return (
    <NativeLabel
      data-slot="form-label"
      data-error={!!error}
      className={cn("data-[error=true]:text-destructive", className)}
      htmlFor={formItemId}
      {...props}
    />
  );
}

type FormControlAttributes = {
  "data-slot": string;
  id: string;
  "aria-describedby": string;
  "aria-invalid": boolean;
};

function FormInputControl({
  children
}: {
  children: React.ReactElement<Partial<FormControlAttributes>>;
}): React.ReactElement {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();

  return React.cloneElement(children, {
    "data-slot": "form-control",
    id: formItemId,
    "aria-describedby": error ? `${formDescriptionId} ${formMessageId}` : formDescriptionId,
    "aria-invalid": Boolean(error)
  });
}

function FormDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element {
  const { formDescriptionId } = useFormField();

  return (
    <Box
      component="p"
      data-slot="form-description"
      id={formDescriptionId}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function FormMessage({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element | null {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message ?? "") : props.children;

  if (!body) {
    return null;
  }

  return (
    <Box
      component="p"
      data-slot="form-message"
      id={formMessageId}
      className={cn("text-sm text-destructive", className)}
      {...props}
    >
      {body}
    </Box>
  );
}

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormInputControl,
  FormDescription,
  FormMessage,
  FormField
};
export { default as FormControl, type FormControlProps } from "@mui/material/FormControl";
export { default as FormHelperText, type FormHelperTextProps } from "@mui/material/FormHelperText";
