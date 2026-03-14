import { z } from "zod";

export const jobFieldsSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  companyEmail: z.string().min(1, "Company email is required").email("Invalid email"),
  description: z.string().min(1, "Description is required"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  language: z.string().min(1, "Language / tech is required"),
  location: z.string().min(1, "Location is required"),
  workType: z.string().min(1, "Work type is required"),
});

export type JobFieldsValues = z.infer<typeof jobFieldsSchema>;

export const initialJobFieldsValues: JobFieldsValues = {
  companyName: "",
  companyEmail: "",
  description: "",
  tags: [],
  language: "",
  location: "",
  workType: "",
};

export function validateJobFields(values: JobFieldsValues) {
  const result = jobFieldsSchema.safeParse(values);
  return {
    isValid: result.success,
    errors: result.success ? null : result.error.flatten().fieldErrors,
  };
}
