"use client";

import { useCallback, useMemo, useState } from "react";
import type { SelectChangeEvent } from "@mui/material";
import {
  initialJobFieldsValues,
  validateJobFields,
  type JobFieldsValues,
} from "../../lib/jobFieldsSchema";

export function useJobFieldsForm() {
  const [values, setValues] = useState<JobFieldsValues>(initialJobFieldsValues);
  const [showErrors, setShowErrors] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const { isValid, errors } = useMemo(
    () => validateJobFields(values),
    [values],
  );

  const setCompanyName = useCallback((value: string) => {
    setValues((prev) => ({ ...prev, companyName: value }));
  }, []);
  const setCompanyEmail = useCallback((value: string) => {
    setValues((prev) => ({ ...prev, companyEmail: value }));
  }, []);
  const setDescription = useCallback((value: string) => {
    setValues((prev) => ({ ...prev, description: value }));
  }, []);
  const setTags = useCallback((value: string[]) => {
    setValues((prev) => ({ ...prev, tags: value }));
  }, []);
  const setLanguage = useCallback((e: SelectChangeEvent<string>) => {
    setValues((prev) => ({ ...prev, language: e.target.value }));
  }, []);
  const setLocation = useCallback((e: SelectChangeEvent<string>) => {
    setValues((prev) => ({ ...prev, location: e.target.value }));
  }, []);
  const setWorkType = useCallback((e: SelectChangeEvent<string>) => {
    setValues((prev) => ({ ...prev, workType: e.target.value }));
  }, []);

  const revealErrors = useCallback(() => setShowErrors(true), []);
  const reset = useCallback(() => {
    setValues(initialJobFieldsValues);
    setShowErrors(false);
    setResetKey((k) => k + 1);
  }, []);

  return {
    values,
    setCompanyName,
    setCompanyEmail,
    setDescription,
    setTags,
    setLanguage,
    setLocation,
    setWorkType,
    isValid,
    errors: showErrors ? errors : null,
    showErrors,
    revealErrors,
    reset,
    resetKey,
  };
}
