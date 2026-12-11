"use client";

import Link from "next/link";

import MuiButton, { type ButtonProps as MuiButtonProps } from "@mui/material/Button";

import { cn } from "@/lib/utils";

const variants = {
  default: "contained",
  outline: "outlined",
  ghost: "text",
  contained: "contained",
  outlined: "outlined",
  text: "text"
} as const;

const sizes = {
  default: "medium",
  sm: "small",
  lg: "large",
  small: "small",
  medium: "medium",
  large: "large",
  icon: "medium",
  "icon-sm": "small",
  "icon-lg": "large"
} as const;

const sizeClasses: Partial<Record<keyof typeof sizes, string>> = {
  icon: "size-9 min-w-0 p-0",
  "icon-sm": "size-8 min-w-0 p-0",
  "icon-lg": "size-10 min-w-0 p-0"
};

const colors = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  danger: "error",
  warning: "warning",
  info: "info",
  light: "inherit",
  dark: "inherit",
  link: "inherit"
} as const;

const defaultTone = {
  contained: "bg-primary text-primary-foreground hover:bg-primary/90",
  outlined: "border-border text-foreground hover:bg-accent",
  text: "text-foreground hover:bg-accent"
};

type AppButtonProps = Omit<MuiButtonProps, "variant" | "size" | "component"> & {
  variant?: keyof typeof variants | null;
  size?: keyof typeof sizes | null;
  colorStyle?: keyof typeof colors | null;
  isLoading?: boolean;
  loadingText?: string;
  target?: string;
  rel?: string;
};

function AppButton({
  variant,
  size,
  color,
  colorStyle,
  className,
  children,
  isLoading,
  loading = isLoading,
  loadingText,
  loadingPosition = isLoading || loadingText ? "start" : undefined,
  disableElevation = true,
  ...props
}: AppButtonProps): React.JSX.Element {
  const muiVariant = colorStyle === "link" ? "text" : variants[variant ?? "default"];
  const buttonSize = size ?? "default";
  const muiColor = color ?? (colorStyle ? colors[colorStyle] : "inherit");

  return (
    <MuiButton
      LinkComponent={Link}
      {...props}
      data-slot="button"
      variant={muiVariant}
      size={sizes[buttonSize]}
      color={muiColor}
      disableElevation={disableElevation}
      loading={loading}
      loadingPosition={loadingPosition}
      className={cn(
        "shrink-0 gap-2 rounded-md normal-case focus-visible:ring-2 focus-visible:ring-ring/50 disabled:opacity-50",
        !color && !colorStyle && defaultTone[muiVariant],
        colorStyle === "light" &&
          "border-neutral-300 bg-neutral-50 text-neutral-900 hover:bg-neutral-200",
        colorStyle === "dark" &&
          "border-neutral-700 bg-neutral-900 text-neutral-50 hover:bg-neutral-800",
        colorStyle === "link" && "text-primary underline-offset-4 hover:underline",
        sizeClasses[buttonSize],
        className
      )}
    >
      {loading && loadingText ? loadingText : children}
    </MuiButton>
  );
}

export { AppButton, type AppButtonProps, MuiButton as Button, type MuiButtonProps as ButtonProps };
export { default as IconButton, type IconButtonProps } from "@mui/material/IconButton";
