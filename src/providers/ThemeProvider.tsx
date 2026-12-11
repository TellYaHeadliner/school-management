"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { createTheme, ThemeProvider as MuiThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  colorSchemes: { light: true, dark: true },
  cssVariables: { colorSchemeSelector: "class" },
  typography: { fontFamily: "var(--font-geist-sans), sans-serif" }
});

export function ThemeProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <MuiThemeProvider theme={theme} defaultMode="light" modeStorageKey="theme">
        {children}
      </MuiThemeProvider>
    </AppRouterCacheProvider>
  );
}
