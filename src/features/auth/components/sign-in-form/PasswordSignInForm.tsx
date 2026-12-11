"use client";

import type { FormEventHandler } from "react";

import { LoaderCircle } from "lucide-react";
import type { UseFormReturn } from "react-hook-form";

import {
  AppButton as Button,
  Form,
  FormInputControl as FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  NativeInput as Input
} from "@/ui";
import { type SignInValues } from "@/features/auth/schemas/auth.schema";

type PasswordSignInFormProps = {
  form: UseFormReturn<SignInValues>;
  isPasswordSignInPending: boolean;
  isSigningIn: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
};

export function PasswordSignInForm({
  form,
  isPasswordSignInPending,
  isSigningIn,
  onSubmit
}: PasswordSignInFormProps) {
  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-5">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  disabled={isSigningIn}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  disabled={isSigningIn}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSigningIn}>
          {isPasswordSignInPending && (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          )}
          <span>Sign In</span>
        </Button>
      </form>
    </Form>
  );
}
