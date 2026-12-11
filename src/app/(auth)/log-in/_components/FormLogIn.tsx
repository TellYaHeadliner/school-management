"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import { Button, Divider, Form, FormField, TextField } from "@/ui";
import { logInSchema } from "@/app/(auth)/log-in/_schemas/log-in.schema";

type LogInValues = z.infer<typeof logInSchema>;

const FormLogIn = () => {
  const form = useForm<LogInValues>({
    resolver: zodResolver(logInSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  return (
    <Form {...form}>
      <form className="grid gap-4" noValidate>
        <FormField
          name="email"
          render={({ field: { ref, ...field }, fieldState: { error } }) => (
            <TextField
              {...field}
              label="Email"
              required
              inputRef={ref}
              error={Boolean(error)}
              helperText={error?.message ?? "Vui lòng nhập email"}
              slotProps={{ htmlInput: { maxLength: 60, autoComplete: "name" } }}
              type="email"
            />
          )}
        />
        <FormField
          name="password"
          render={({ field: { ref, ...field }, fieldState: { error } }) => (
            <TextField
              {...field}
              label="Password"
              required
              inputRef={ref}
              error={Boolean(error)}
              helperText={error?.message ?? "Vui lòng nhập mật khẩu"}
              slotProps={{ htmlInput: { maxLength: 60, autoComplete: "name" } }}
              type="password"
            />
          )}
        />
      </form>
    </Form>
  );
};

export default FormLogIn;
