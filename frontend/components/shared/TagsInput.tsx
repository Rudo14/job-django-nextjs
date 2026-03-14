"use client";

import React, { useState, useCallback, KeyboardEvent } from "react";
import { Chip, TextField } from "@mui/material";
import { theme } from "../../lib/theme";

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: theme.surface,
    borderRadius: "10px",
    "& fieldset": { borderColor: theme.border, borderRadius: "10px" },
    "&:hover fieldset": { borderColor: theme.foreground },
    "&.Mui-focused fieldset": { borderColor: theme.foreground, borderWidth: 1 },
  },
  "& .MuiInputLabel-root": { color: theme.foreground },
  "& .MuiFormHelperText-root": { color: theme.foreground },
};

type TagsInputProps = {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
};

export default function TagsInput({
  value,
  onChange,
  placeholder = "Type and press Enter or comma to add",
  disabled,
}: TagsInputProps) {
  const [inputValue, setInputValue] = useState("");

  const addTag = useCallback(
    (tag: string) => {
      const trimmed = tag.trim();
      if (!trimmed || value.includes(trimmed)) return;
      onChange([...value, trimmed]);
    },
    [value, onChange],
  );

  const removeTag = useCallback(
    (index: number) => {
      onChange(value.filter((_, i) => i !== index));
    },
    [value, onChange],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        addTag(inputValue);
        setInputValue("");
      }
    },
    [inputValue, addTag],
  );

  const handleBlur = useCallback(() => {
    if (inputValue.trim()) {
      addTag(inputValue);
      setInputValue("");
    }
  }, [inputValue, addTag]);

  return (
    <div className="flex min-h-[40px] flex-wrap items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2">
      {value.map((tag, index) => (
        <Chip
          key={`${tag}-${index}`}
          label={tag}
          size="small"
          onDelete={() => removeTag(index)}
          disabled={disabled}
          sx={{
            backgroundColor: theme.background,
            color: theme.foreground,
            border: `1px solid ${theme.border}`,
            "& .MuiChip-deleteIcon": { color: theme.foreground },
          }}
        />
      ))}
      <TextField
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        placeholder={value.length === 0 ? placeholder : ""}
        disabled={disabled}
        variant="standard"
        size="small"
        InputProps={{ disableUnderline: true }}
        sx={{
          ...inputStyles,
          flex: 1,
          minWidth: 120,
          "& .MuiInput-root": { padding: 0 },
        }}
      />
    </div>
  );
}
