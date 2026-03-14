"use client";

import React, { useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select as MuiSelect,
  type SelectChangeEvent,
} from "@mui/material";
import Select, { selectStyles } from "../shared/Select";
import Input from "../shared/Input";
import TagsInput from "../shared/TagsInput";
import Button from "../shared/Button";
import { usePostsStore } from "../../store/postsStore";
import { useJobFieldsForm } from "./useJobFieldsForm";
import { useJobFieldOptions } from "./useJobFieldOptions";
import type { OptionWithIcon } from "./types";

const PLACEHOLDER = "Select...";
const fieldCardClass = "rounded-xl border border-border bg-background/50 p-4";
const fieldTitleClass = "text-sm font-medium text-foreground";

function SelectWithIcons({
  label,
  labelId,
  value,
  onChange,
  options,
  placeholder = PLACEHOLDER,
}: {
  label: string;
  labelId: string;
  value: string;
  onChange: (e: SelectChangeEvent<string>) => void;
  options: OptionWithIcon[];
  placeholder?: string;
}) {
  const renderValue = useCallback(
    (val: string) => {
      if (!val) return placeholder;
      const opt = options.find((o) => o.value === val);
      if (!opt) return val;
      return (
        <span className="flex items-center gap-2">
          {opt.icon}
          {opt.label}
        </span>
      );
    },
    [options, placeholder],
  );
  return (
    <FormControl fullWidth sx={selectStyles}>
      <InputLabel id={labelId}>{label}</InputLabel>
      <MuiSelect
        labelId={labelId}
        value={value}
        label={label}
        onChange={onChange}
        renderValue={renderValue}
      >
        <MenuItem value="">
          <em>{placeholder}</em>
        </MenuItem>
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            <span className="flex items-center gap-2">
              {opt.icon}
              {opt.label}
            </span>
          </MenuItem>
        ))}
      </MuiSelect>
    </FormControl>
  );
}

function FieldCard({
  title,
  children,
  error,
}: {
  title: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <div className={fieldCardClass}>
      <h3 className={fieldTitleClass}>{title}</h3>
      <div className="mt-3">
        {children}
        {error && <p className="mt-1 text-xs text-error">{error}</p>}
      </div>
    </div>
  );
}

export default function EmployerFields() {
  const router = useRouter();
  const options = useJobFieldOptions();
  const { createPost, fetchPosts, isLoading, error } = usePostsStore();
  const {
    values,
    setCompanyName,
    setCompanyEmail,
    setDescription,
    setTags,
    setLanguage,
    setLocation,
    setWorkType,
    isValid,
    errors,
    revealErrors,
    reset,
    resetKey,
  } = useJobFieldsForm();

  const handleSubmit = useCallback(async () => {
    if (!isValid) {
      revealErrors();
      return;
    }
    try {
      await createPost({
        company_name: values.companyName,
        company_email: values.companyEmail,
        description: values.description,
        tags: values.tags,
        language: values.language,
        location: values.location,
        work_type: values.workType,
      });
      reset();
      await fetchPosts();
      router.push("/employer/jobs");
    } catch {
      // error from store
    }
  }, [
    isValid,
    revealErrors,
    values.companyName,
    values.companyEmail,
    values.description,
    values.tags,
    values.language,
    values.location,
    values.workType,
    createPost,
    reset,
    fetchPosts,
    router,
  ]);

  return (
    <section className="mt-16">
      <h2 className="text-xl font-semibold text-foreground">
        Fill your fields
      </h2>
      <p className="mt-1 text-sm text-foreground/80">
        Add company details, description, tags, language, location, and work
        type.
      </p>

      <div className="mt-6 space-y-6">
        <FieldCard title="Company name" error={errors?.companyName?.[0]}>
          <Input
            placeholder="Your company name"
            value={values.companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            size="small"
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
          />
        </FieldCard>

        <FieldCard title="Company email" error={errors?.companyEmail?.[0]}>
          <Input
            type="email"
            placeholder="company@example.com"
            value={values.companyEmail}
            onChange={(e) => setCompanyEmail(e.target.value)}
            size="small"
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
          />
        </FieldCard>

        <FieldCard title="Description" error={errors?.description?.[0]}>
          <Input
            placeholder="Job description"
            value={values.description}
            onChange={(e) => setDescription(e.target.value)}
            multiline
            minRows={3}
            size="small"
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
          />
        </FieldCard>

        <FieldCard title="Tags" error={errors?.tags?.[0]}>
          <TagsInput
            value={values.tags}
            onChange={setTags}
            placeholder="e.g. react, node, python — press Enter or comma to add"
          />
        </FieldCard>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <FieldCard title="Language / Tech" error={errors?.language?.[0]}>
          <SelectWithIcons
            label="Select language or tech"
            labelId="language-select-label"
            value={values.language}
            onChange={setLanguage}
            options={options.languageOptions}
            placeholder={PLACEHOLDER}
          />
        </FieldCard>

        <FieldCard title="Location" error={errors?.location?.[0]}>
          <SelectWithIcons
            label="Select location"
            labelId="location-select-label"
            value={values.location}
            onChange={setLocation}
            options={options.countryOptions}
            placeholder={PLACEHOLDER}
          />
        </FieldCard>

        <FieldCard title="Work type" error={errors?.workType?.[0]}>
          <Select
            key={resetKey}
            label="Full-time, Hybrid, Remote..."
            options={options.workTypeOptions}
            allowEmpty
            value={values.workType ?? ""}
            onChange={setWorkType}
          />
        </FieldCard>
      </div>

      {errors && !isValid && (
        <p className="mt-4 text-sm text-foreground/80">
          All fields are required to create a job.
        </p>
      )}

      {error && <p className="mt-4 text-sm text-error">{error}</p>}

      <div className="mt-8">
        <Button
          fullWidth={false}
          disabled={!isValid || isLoading}
          onClick={handleSubmit}
          sx={{
            px: 4,
            py: 1.5,
            borderRadius: "10px",
            textTransform: "none",
            fontWeight: 600,
          }}
        >
          {isLoading ? "Creating…" : "Create new job"}
        </Button>
      </div>
    </section>
  );
}
