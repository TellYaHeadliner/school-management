"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";

import { useColorScheme } from "@mui/material/styles";
import { toast } from "sonner";

import { env } from "@/env";

import { cn } from "@/lib/utils";

const GOOGLE_IDENTITY_SERVICES_URL = "https://accounts.google.com/gsi/client";

type GoogleSignInButtonProps = {
  disabled: boolean;
  onCredential: (credential: string) => Promise<void>;
};

export function GoogleSignInButton({ disabled, onCredential }: GoogleSignInButtonProps) {
  const clientId = env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const { mode, systemMode } = useColorScheme();
  const resolvedTheme = mode === "system" ? systemMode : mode;
  const buttonRef = useRef<HTMLDivElement>(null);
  const callbackRef = useRef(onCredential);
  const callbackInFlightRef = useRef(false);
  const handledCredentialRef = useRef<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    callbackRef.current = onCredential;
  }, [onCredential]);

  const handleCredential = useCallback((response: GoogleCredentialResponse): void => {
    const { credential } = response;

    if (!credential || callbackInFlightRef.current || handledCredentialRef.current === credential) {
      return;
    }

    callbackInFlightRef.current = true;
    handledCredentialRef.current = credential;
    void callbackRef.current(credential).finally(() => {
      callbackInFlightRef.current = false;
    });
  }, []);

  useEffect(() => {
    const google = window.google;

    if (!clientId || !isLoaded || !google) {
      return;
    }

    google.accounts.id.initialize({
      client_id: clientId,
      auto_select: false,
      ux_mode: "popup",
      callback: handleCredential
    });
  }, [clientId, handleCredential, isLoaded]);

  useEffect(() => {
    const button = buttonRef.current;
    const google = window.google;

    if (!clientId || !isLoaded || !button || !google) {
      return;
    }

    button.replaceChildren();
    google.accounts.id.renderButton(button, {
      type: "standard",
      theme: resolvedTheme === "dark" ? "filled_black" : "outline",
      size: "large",
      text: "continue_with",
      shape: "rectangular",
      logo_alignment: "left",
      width: Math.floor(button.clientWidth || 320)
    });
  }, [clientId, isLoaded, resolvedTheme]);

  if (!clientId) {
    return null;
  }

  return (
    <>
      <Script
        src={GOOGLE_IDENTITY_SERVICES_URL}
        strategy="afterInteractive"
        onLoad={() => setIsLoaded(true)}
        onError={() => toast.error("Google sign-in failed. Please try again.")}
      />
      <div
        className={cn("w-full", disabled && "pointer-events-none opacity-50")}
        aria-busy={disabled}
        aria-disabled={disabled}
      >
        <div ref={buttonRef} className="min-h-10 w-full" />
      </div>
    </>
  );
}
