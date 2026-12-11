"use client";

import * as React from "react";

import Box from "@mui/material/Box";

import { cn } from "@/lib/utils";

type NativeLabelProps = React.ComponentProps<"label">;

function NativeLabel({ className, ...props }: NativeLabelProps): React.JSX.Element {
  return (
    <Box
      component="label"
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { NativeLabel, type NativeLabelProps };
export { default as Label, type FormLabelProps as LabelProps } from "@mui/material/FormLabel";
export { default as InputLabel, type InputLabelProps } from "@mui/material/InputLabel";
