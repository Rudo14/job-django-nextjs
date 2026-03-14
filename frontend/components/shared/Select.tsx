"use client";

import React from "react";
import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select as MuiSelect,
  type SelectChangeEvent,
} from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { theme } from "../../lib/theme";

/** Shared select styles – white background, same look as Language/Tech. Use for all selects. */
export const selectStyles: SxProps<Theme> = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#ffffff",
    color: theme.foreground,
    borderRadius: "10px",
    "& fieldset": { borderColor: theme.border, borderRadius: "10px" },
    "&:hover fieldset": { borderColor: theme.foreground },
    "&.Mui-focused fieldset": { borderColor: theme.foreground, borderWidth: 1 },
  },
  "& .MuiInputLabel-root": { color: theme.foreground },
  "& .MuiFormHelperText-root": { color: theme.foreground },
};

export type SelectOption = { value: string; label: string };

type SelectProps = {
  label?: string;
  options: SelectOption[];
  allowEmpty?: boolean;
  fullWidth?: boolean;
  name?: string;
  value?: string;
  onChange?: (event: SelectChangeEvent<string>) => void;
  onBlur?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  inputRef?: React.Ref<unknown>;
  error?: boolean;
  helperText?: React.ReactNode;
  sx?: SxProps<Theme>;
  disabled?: boolean;
};

const selectId = (n?: string) => `select-${n ?? "default"}-label`;

const Select = React.forwardRef<
  HTMLInputElement | HTMLSelectElement,
  SelectProps
>(function Select(
  {
    label = "",
    options,
    allowEmpty = true,
    fullWidth = true,
    name,
    value,
    onChange,
    onBlur,
    inputRef,
    error = false,
    helperText,
    sx,
    disabled,
  },
  ref,
) {
  const [internalValue, setInternalValue] = React.useState("");
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const id = selectId(name);

  const handleChange = (event: SelectChangeEvent<string>) => {
    if (!isControlled) setInternalValue(event.target.value);
    onChange?.(event);
  };

  return (
    <FormControl
      fullWidth={fullWidth}
      error={error}
      disabled={disabled}
      sx={sx ? ([selectStyles, sx] as SxProps<Theme>) : selectStyles}
    >
      {label && <InputLabel id={id}>{label}</InputLabel>}
      <MuiSelect
        labelId={label ? id : undefined}
        id={name}
        name={name}
        value={currentValue}
        label={label}
        onChange={handleChange}
        onBlur={onBlur}
        inputRef={inputRef ?? ref}
        sx={{ color: theme.foreground }}
      >
        {allowEmpty && (
          <MenuItem value="">
            <em>Select...</em>
          </MenuItem>
        )}
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </MuiSelect>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
});

export default Select;
