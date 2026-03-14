"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import ReactCountryFlag from "react-country-flag";
import {
  COUNTRIES,
  LANGUAGES_WITH_ICONS,
  WORK_TYPES,
} from "../../lib/jobOptions";
import type { OptionWithIcon } from "./types";

const FLAG_STYLE = { width: "1.25rem", height: "1.25rem" };

export type { OptionWithIcon };

type JobFieldOptionsReturn = {
  languageOptions: OptionWithIcon[];
  countryOptions: OptionWithIcon[];
  workTypeOptions: { value: string; label: string }[];
};

export function useJobFieldOptions(): JobFieldOptionsReturn {
  const languageOptions = useMemo<OptionWithIcon[]>(
    () =>
      LANGUAGES_WITH_ICONS.map((lang) => ({
        value: lang.name,
        label: lang.name,
        icon: (
          <Image
            src={lang.icon}
            alt=""
            width={20}
            height={20}
            className="h-5 w-5 shrink-0"
          />
        ),
      })),
    [],
  );

  const countryOptions = useMemo<OptionWithIcon[]>(
    () =>
      COUNTRIES.map((country) => ({
        value: country.name,
        label: country.name,
        icon: country.code ? (
          <ReactCountryFlag countryCode={country.code} svg style={FLAG_STYLE} />
        ) : undefined,
      })),
    [],
  );

  const workTypeOptions = useMemo(
    () => WORK_TYPES.map((v) => ({ value: v, label: v })),
    [],
  );

  return { languageOptions, countryOptions, workTypeOptions };
}
