"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import { Button, Form, FormField, TextField } from "@/ui";
import { profilePreviewSchema } from "@/features/ui-sandbox/schemas/profile-preview.schema";

type ProfileValues = z.infer<typeof profilePreviewSchema>;

export function ProfilePreview({ onSave }: { onSave: (name: string) => void }): React.JSX.Element {
  const form = useForm<ProfileValues>({
    resolver: zodResolver(profilePreviewSchema),
    defaultValues: { name: "", email: "" }
  });

  return (
    <Form {...form}>
      <form
        className="grid gap-4"
        noValidate
        onSubmit={form.handleSubmit(({ name }) => onSave(name))}
      >
        <FormField
          name="name"
          render={({ field: { ref, ...field }, fieldState: { error } }) => (
            <TextField
              {...field}
              label="Display name"
              required
              inputRef={ref}
              error={Boolean(error)}
              helperText={error?.message ?? "Use your first and last name."}
              slotProps={{ htmlInput: { maxLength: 60, autoComplete: "name" } }}
              size="small"
            />
          )}
        />
        <FormField
          name="email"
          render={({ field: { ref, ...field }, fieldState: { error } }) => (
            <TextField
              {...field}
              label="Email address"
              type="email"
              autoComplete="email"
              variant="filled"
              required
              inputRef={ref}
              error={Boolean(error)}
              helperText={error?.message ?? "Use a sample address such as alex@example.com."}
              size="small"
            />
          )}
        />
        <div className="flex flex-wrap gap-2">
          <Button type="submit" variant="contained" loading={form.formState.isSubmitting}>
            Save preview
          </Button>
          <Button type="button" onClick={() => form.reset()}>
            Reset
          </Button>
        </div>
      </form>
    </Form>
  );
}
