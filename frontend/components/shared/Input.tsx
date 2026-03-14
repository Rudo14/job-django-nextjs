"use client";

import TextField from "@mui/material/TextField";
import type { TextFieldProps } from "@mui/material/TextField";
import { theme } from "../../lib/theme";

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: theme.background,
    color: theme.foreground,
    "& fieldset": { borderColor: theme.border },
    "&:hover fieldset": { borderColor: theme.foreground },
    "&.Mui-focused fieldset": { borderColor: theme.foreground, borderWidth: 1 },
  },
  "& .MuiInputLabel-root": { color: theme.foreground },
  "& .MuiFormHelperText-root": { color: theme.foreground },
};

export default function Input(props: TextFieldProps) {
  return <TextField fullWidth variant="outlined" sx={inputStyles} {...props} />;
}
