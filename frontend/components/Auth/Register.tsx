"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Input from "../shared/Input";
import Button from "../shared/Button";
import Select from "../shared/Select";
import AuthCard from "../shared/AuthCard";
import { useAuthStore } from "../../store/authStore";

const registerSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string(),
  email: z.string().min(1, "Email is required").email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  userType: z.enum(["employer", "individual"]),
});

type RegisterFormData = z.infer<typeof registerSchema>;

const userTypeOptions = [
  { value: "employer", label: "Employer" },
  { value: "individual", label: "Individual" },
];

type FieldType = "text" | "email" | "password" | "select";

type RegisterFieldConfig = {
  name: keyof RegisterFormData;
  label: string;
  type: FieldType;
  options?: { value: string; label: string }[];
  allowEmpty?: boolean;
  optional?: boolean;
};

const registerFields: RegisterFieldConfig[] = [
  { name: "firstName", label: "First name", type: "text" },
  { name: "lastName", label: "Last name", type: "text", optional: true },
  { name: "email", label: "Email", type: "email" },
  {
    name: "userType",
    label: "I am",
    type: "select",
    options: userTypeOptions,
    allowEmpty: false,
  },
  { name: "password", label: "Password", type: "password" },
];

export default function Register() {
  const router = useRouter();
  const registerUser = useAuthStore((s) => s.register);
  const isLoading = useAuthStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      userType: "individual",
    },
  });

  async function onSubmit(data: RegisterFormData) {
    try {
      await registerUser({
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        user_type: data.userType,
        password: data.password,
      });
      const { user } = useAuthStore.getState();
      if (user?.user_type === "employer") {
        router.push("/employer");
      } else {
        router.push("/");
      }
    } catch {
      // error is shown from store
    }
  }

  return (
    <AuthCard title="Registration">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {registerFields.map((field) => {
          const error = errors[field.name];
          const label = field.optional
            ? `${field.label} (optional)`
            : field.label;
          const commonProps = {
            label,
            error: !!error,
            helperText: error?.message,
            ...register(field.name),
          };

          if (field.type === "select" && field.options) {
            return (
              <Select
                key={field.name}
                {...commonProps}
                options={field.options}
                allowEmpty={field.allowEmpty ?? true}
              />
            );
          }

          return (
            <Input
              key={field.name}
              {...commonProps}
              type={
                field.type === "email"
                  ? "email"
                  : field.type === "password"
                    ? "password"
                    : "text"
              }
            />
          );
        })}
        {error && <p className="text-sm text-error">{error}</p>}
        <Button type="submit" disabled={isLoading} sx={{ mt: 1 }}>
          {isLoading ? "Registering..." : "Register"}
        </Button>
        <p className="mt-4 text-sm text-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium underline hover:opacity-80"
          >
            Login
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
