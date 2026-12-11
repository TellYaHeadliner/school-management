"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Menu as MenuIcon } from "lucide-react";
import Divider from "@mui/material/Divider";
import ListSubheader from "@mui/material/ListSubheader";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useColorScheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

import { routes } from "@/config/routes";

import { AppButton as Button } from "@/ui";

export function MobileNavigation(): React.JSX.Element {
  const id = useId();
  const isSandbox = usePathname() === routes.sandbox;
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const isDesktop = useMediaQuery("(min-width: 48rem)");
  const { mode, systemMode, setMode } = useColorScheme();
  const resolvedMode = mode === "system" ? systemMode : mode;
  const open = Boolean(anchor) && !isDesktop;
  const closeMenu = () => setAnchor(null);

  return (
    <div className="md:hidden">
      <Button
        id={id}
        variant="outline"
        size="icon-lg"
        className="size-11"
        type="button"
        aria-label="Open navigation menu"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        <MenuIcon className="size-5" aria-hidden="true" />
      </Button>
      <Menu
        anchorEl={anchor}
        open={open}
        onClose={closeMenu}
        disableScrollLock
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          list: { "aria-labelledby": id },
          paper: { className: "w-48" }
        }}
      >
        <ListSubheader disableSticky>Navigation</ListSubheader>
        <MenuItem component={Link} href={routes.home} onClick={closeMenu}>
          Home
        </MenuItem>
        <MenuItem component={Link} href={routes.features} onClick={closeMenu}>
          Features
        </MenuItem>
        <MenuItem
          component={Link}
          href={routes.sandbox}
          selected={isSandbox}
          aria-current={isSandbox ? "page" : undefined}
          onClick={closeMenu}
        >
          Sandbox
        </MenuItem>
        <Divider />
        <ListSubheader disableSticky>Appearance</ListSubheader>
        <MenuItem onClick={() => setMode(resolvedMode === "dark" ? "light" : "dark")}>
          Toggle theme
        </MenuItem>
      </Menu>
    </div>
  );
}
