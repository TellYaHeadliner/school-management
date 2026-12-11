"use client";

import Divider, { type DividerProps } from "@mui/material/Divider";

import { cn } from "@/lib/utils";

type SeparatorProps = DividerProps<"div"> & { decorative?: boolean };

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: SeparatorProps): React.JSX.Element {
  return (
    <Divider
      component="div"
      data-slot="separator"
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      orientation={orientation}
      data-orientation={orientation}
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}

export { Divider, type DividerProps, Separator, type SeparatorProps };
