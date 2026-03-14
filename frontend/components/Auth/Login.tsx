"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Input from "../shared/Input";
import Button from "../shared/Button";
import AuthCard from "../shared/AuthCard";
import { useAuthStore } from "../../store/authStore";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

type FieldType = "text" | "email" | "password";

type LoginFieldConfig = {
  name: keyof LoginFormData;
  label: string;
  type: FieldType;
};

const loginFields: LoginFieldConfig[] = [
  { name: "email", label: "Email", type: "email" },
  { name: "password", label: "Password", type: "password" },
];

export default function Login() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LoginFormData) {
    try {
      await login(data);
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
    <AuthCard title="Login">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {loginFields.map((field) => {
          const error = errors[field.name];
          const commonProps = {
            label: field.label,
            error: !!error,
            helperText: error?.message,
            ...register(field.name),
          };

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
          {isLoading ? "Logging in..." : "Login"}
        </Button>
        <p className="mt-4 text-sm text-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium underline hover:opacity-80"
          >
            Register
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
