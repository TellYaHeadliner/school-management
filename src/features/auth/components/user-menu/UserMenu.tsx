"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { CircleUserRound, LogOut } from "lucide-react";
import Divider from "@mui/material/Divider";
import ListSubheader from "@mui/material/ListSubheader";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

import { routes } from "@/config/routes";

import { cn } from "@/lib/utils";

import { useAuthStore } from "@/stores/auth.store";

import { AppButton as Button } from "@/ui";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { useLogout } from "@/features/auth/hooks/use-logout";

type UserMenuProps = {
  variant?: "default" | "compact";
};

const getInitials = (username: string): string =>
  username
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((value) => value.charAt(0).toUpperCase())
    .join("");

export function UserMenu({ variant = "default" }: UserMenuProps): React.JSX.Element | null {
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const session = useAuthStore((state) => state.session);
  const { data: user, isPending } = useCurrentUser();
  const logoutMutation = useLogout();
  const [brokenImageSrc, setBrokenImageSrc] = useState<string | null>(null);
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const id = useId();
  const closeMenu = () => setAnchor(null);
  const isCompact = variant === "compact";
  const isSessionResolving = !hasHydrated || (Boolean(session?.accessToken) && isPending);

  if (isCompact && isSessionResolving) {
    return <div className="size-11 animate-pulse rounded-full bg-muted" aria-hidden="true" />;
  }

  if (!isCompact && isPending) {
    return <div className="h-10 w-32 animate-pulse rounded-lg bg-muted" aria-hidden="true" />;
  }

  if (!user && !isCompact) {
    return null;
  }

  const showImage = user && user.image !== "" && brokenImageSrc !== user.image;

  return (
    <>
      <Button
        id={id}
        type="button"
        variant="outline"
        size={isCompact ? "icon-lg" : "default"}
        className={cn(isCompact ? "size-11 rounded-full p-0" : "h-11 gap-3 px-3")}
        aria-label="Open account menu"
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        {user ? (
          <span className="relative flex size-9 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {showImage ? (
              <Image
                src={user.image}
                alt=""
                className="object-cover"
                fill
                onError={() => setBrokenImageSrc(user.image)}
                unoptimized
              />
            ) : (
              getInitials(user.username)
            )}
          </span>
        ) : (
          <CircleUserRound className="size-5 text-muted-foreground" aria-hidden="true" />
        )}
        {!isCompact && user && (
          <span className="max-w-32 truncate text-left text-sm font-medium">{user.username}</span>
        )}
      </Button>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={closeMenu}
        disableScrollLock={!user}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          list: { "aria-labelledby": id },
          paper: { className: user ? "w-56" : "w-40" }
        }}
      >
        {user && (
          <ListSubheader disableSticky className="space-y-1 py-2">
            <div className="truncate text-sm font-medium">{user.username}</div>
            <div className="truncate text-xs font-normal text-muted-foreground">{user.email}</div>
          </ListSubheader>
        )}
        {user && <Divider />}
        {user ? (
          <MenuItem
            onClick={() => logoutMutation.mutate(undefined, { onSettled: closeMenu })}
            disabled={logoutMutation.isPending}
            className="gap-2 text-destructive"
          >
            <LogOut className="size-4" aria-hidden="true" />
            {logoutMutation.isPending ? "Logging out..." : "Logout"}
          </MenuItem>
        ) : (
          <MenuItem component={Link} href={routes.signIn} onClick={closeMenu}>
            Sign in
          </MenuItem>
        )}
      </Menu>
    </>
  );
}
