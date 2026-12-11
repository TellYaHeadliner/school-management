import type { Metadata } from "next";

import { UiSandbox } from "@/features/ui-sandbox/components/UiSandbox";

export const metadata: Metadata = {
  title: "UI Sandbox",
  description: "Try the shared Material UI components and their interactive states.",
  robots: { index: false, follow: true }
};

export default function SandboxPage(): React.JSX.Element {
  return <UiSandbox />;
}
