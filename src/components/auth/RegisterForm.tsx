"use client";

import * as React from "react";
import { registerAction } from "@/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { RegisterSchema } from "@/schemas/auth";

export function RegisterForm() {
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [validationErrors, setValidationErrors] = React.useState<{ [key: string]: string }>({});

  const [passwordStrength, setPasswordStrength] = React.useState("");

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.length === 0) setPasswordStrength("");
    else if (val.length < 8) setPasswordStrength("Weak");
    else if (/[A-Z]/.test(val) && /[0-9]/.test(val)) setPasswordStrength("Strong");
    else setPasswordStrength("Medium");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);
    setValidationErrors({});

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const validatedFields = RegisterSchema.safeParse(data);
    if (!validatedFields.success) {
      const fieldErrors: { [key: string]: string } = {};
      validatedFields.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      });
      setValidationErrors(fieldErrors);
      setIsLoading(false);
      return;
    }

    const res = await registerAction(formData);

    if (res?.error) {
      setError(res.error);
    } else if (res?.success) {
      setSuccess(res.success);
    }
    
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">{error}</div>}
      {success && <div className="p-3 bg-success/10 text-success text-sm rounded-md">{success}</div>}

      <Input
        label="Name"
        name="name"
        placeholder="John Doe"
        disabled={isLoading}
        error={validationErrors.name}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="john@example.com"
        disabled={isLoading}
        error={validationErrors.email}
      />
      
      <div className="space-y-1">
        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="********"
          disabled={isLoading}
          error={validationErrors.password}
          onChange={handlePasswordChange}
        />
        {passwordStrength && (
          <p className={`text-xs ${
            passwordStrength === "Weak" ? "text-destructive" :
            passwordStrength === "Medium" ? "text-warning" : "text-success"
          }`}>
            Password strength: {passwordStrength}
          </p>
        )}
      </div>

      <Button type="submit" className="w-full" isLoading={isLoading}>
        Create Account
      </Button>
    </form>
  );
}
