"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { routes } from "@/config/routes";
import { env } from "@/env";

import { AppError } from "@/lib/app-error";

import { useAuthStore } from "@/stores/auth.store";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, Separator } from "@/ui";
import { GoogleSignInButton } from "@/features/auth/components/google-sign-in-button";
import { PasswordSignInForm } from "@/features/auth/components/sign-in-form/PasswordSignInForm";
import { useGoogleSignIn } from "@/features/auth/hooks/use-google-sign-in";
import { useSignIn } from "@/features/auth/hooks/use-sign-in";
import { SignInSchema, type SignInValues } from "@/features/auth/schemas/auth.schema";

export function SignInForm() {
  const router = useRouter();
  const hasGoogleClient = Boolean(env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);
  const { isPending: isPasswordSignInPending, mutateAsync: signIn } = useSignIn();
  const { isPending: isGoogleSignInPending, mutateAsync: signInWithGoogle } = useGoogleSignIn();
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const session = useAuthStore((state) => state.session);
  const signInInFlightRef = useRef(false);
  const isSigningIn = isPasswordSignInPending || isGoogleSignInPending;

  const form = useForm<SignInValues>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  useEffect(() => {
    if (hasHydrated && session?.accessToken) {
      router.replace(routes.dashboard.me);
    }
  }, [hasHydrated, router, session?.accessToken]);

  const onGoogleCredential = async (credential: string): Promise<void> => {
    if (signInInFlightRef.current) {
      return;
    }

    signInInFlightRef.current = true;
    try {
      await signInWithGoogle({ credential });
      toast.success("Signed in successfully.");
    } catch {
      toast.error("Google sign-in failed. Please try again.");
    } finally {
      signInInFlightRef.current = false;
    }
  };

  const onSubmit = form.handleSubmit(async (values) => {
    if (signInInFlightRef.current) {
      return;
    }

    signInInFlightRef.current = true;
    try {
      await signIn(values);
      toast.success("Signed in successfully.");
    } catch (error) {
      const appError = error instanceof AppError ? error : new AppError("Sign in failed.");
      toast.error(appError.message);
    } finally {
      signInInFlightRef.current = false;
    }
  });

  return (
    <Card className="w-full max-w-[400px] border-border/80 shadow-sm">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl">Sign In</CardTitle>
        <CardDescription>Sign in to access the dashboard.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {hasGoogleClient && (
          <>
            <GoogleSignInButton disabled={isSigningIn} onCredential={onGoogleCredential} />
            <Separator />
          </>
        )}
        <PasswordSignInForm
          form={form}
          isPasswordSignInPending={isPasswordSignInPending}
          isSigningIn={isSigningIn}
          onSubmit={onSubmit}
        />
      </CardContent>
    </Card>
  );
}
