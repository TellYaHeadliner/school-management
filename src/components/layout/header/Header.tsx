import Link from "next/link";

import { routes } from "@/config/routes";

import { MobileNavigation } from "@/components/layout/header/MobileNavigation";
import { SandboxNavLink } from "@/components/layout/header/SandboxNavLink";
import { ThemeSwitcher } from "@/components/shared";
import { AppButton as Button } from "@/ui";
import { UserMenu } from "@/features/auth";

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-5xl items-center gap-3">
        <Link href={routes.home} className="text-lg font-semibold tracking-tight">
          Next.js Starter
        </Link>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:ml-auto md:flex"
        >
          <Button href={routes.home} variant="ghost">
            Home
          </Button>
          <Button href={routes.features} variant="ghost">
            Features
          </Button>
          <SandboxNavLink />
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <div className="hidden md:block">
            <ThemeSwitcher />
          </div>
          <UserMenu variant="compact" />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
};
