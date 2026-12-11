"use client";

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon
} from "lucide-react";
import { useColorScheme } from "@mui/material/styles";
import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ className, icons, style, ...props }: ToasterProps): React.JSX.Element {
  const { mode, systemMode } = useColorScheme();
  const resolvedMode = mode === "system" ? systemMode : mode;

  const themeStyles = {
    "--normal-bg": "var(--popover)",
    "--normal-text": "var(--popover-foreground)",
    "--normal-border": "var(--border)",
    "--border-radius": "var(--radius)"
  };

  return (
    <Sonner
      theme={resolvedMode ?? "light"}
      className={["toaster group", className].filter(Boolean).join(" ")}
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
        ...icons
      }}
      style={{ ...themeStyles, ...style }}
      {...props}
    />
  );
}

export { Toaster, type ToasterProps };
export { default as Alert, type AlertProps } from "@mui/material/Alert";
export { default as Snackbar, type SnackbarProps } from "@mui/material/Snackbar";
