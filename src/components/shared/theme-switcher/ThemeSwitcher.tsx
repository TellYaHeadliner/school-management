"use client";

import { useCallback } from "react";

import { MoonIcon, SunIcon } from "lucide-react";
import { useColorScheme } from "@mui/material/styles";

import { AppButton as Button } from "@/ui";

export const ThemeSwitcher = (): React.JSX.Element => {
  const { mode, systemMode, setMode } = useColorScheme();
  const resolvedMode = mode === "system" ? systemMode : mode;

  const toggleTheme = useCallback(() => {
    setMode(resolvedMode === "dark" ? "light" : "dark");
  }, [resolvedMode, setMode]);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 md:flex-row">
      <Button variant="outline" size="icon" onClick={toggleTheme}>
        <SunIcon className="hidden [html.dark_&]:block" />
        <MoonIcon className="hidden [html.light_&]:block" />
        <span className="sr-only">Toggle theme</span>
      </Button>
    </div>
  );
};
