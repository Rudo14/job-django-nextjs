"use client";

import MuiButton from "@mui/material/Button";
import type { ButtonProps } from "@mui/material/Button";
import { theme } from "../../lib/theme";

export default function Button(props: ButtonProps) {
  return (
    <MuiButton
      fullWidth
      variant="contained"
      sx={{
        backgroundColor: theme.primary,
        color: theme.background,
        "&:hover": { backgroundColor: theme.primaryHover },
      }}
      {...props}
    />
  );
}
