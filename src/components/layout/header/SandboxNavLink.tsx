"use client";

import { usePathname } from "next/navigation";

import { FlaskConical } from "lucide-react";

import { routes } from "@/config/routes";

import { AppButton } from "@/ui";

export function SandboxNavLink(): React.JSX.Element {
  const active = usePathname() === routes.sandbox;

  return (
    <AppButton
      href={routes.sandbox}
      variant={active ? "outline" : "ghost"}
      aria-current={active ? "page" : undefined}
      startIcon={<FlaskConical aria-hidden="true" className="size-4" />}
    >
      Sandbox
    </AppButton>
  );
}
