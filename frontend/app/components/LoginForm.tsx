"use client";

import { useState, type SubmitEvent } from "react";
import { login, register } from "@/services/authService";

interface LoginFormProps {
  onLogin: (accessToken: string, email: string) => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const result = isRegistering
        ? await register(email, password)
        : await login(email, password);

      onLogin(result.accessToken, email.trim());
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : isRegistering
            ? "Registration failed."
            : "Login failed."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function toggleMode() {
    setIsRegistering((current) => !current);
    setError("");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0B0F19] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-gray-800 bg-[#111827] p-6"
      >
        <h1 className="text-xl font-semibold text-white">
          {isRegistering ? "Create an account" : "Log in"}
        </h1>

        <label className="block text-sm text-gray-300">
          Email
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-700 bg-[#0B0F19] px-3 py-2 text-white"
          />
        </label>

        <label className="block text-sm text-gray-300">
          Password
          <input
            type="password"
            autoComplete={isRegistering ? "new-password" : "current-password"}
            minLength={isRegistering ? 8 : undefined}
            maxLength={72}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-700 bg-[#0B0F19] px-3 py-2 text-white"
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {isLoading
            ? isRegistering
              ? "Creating account..."
              : "Logging in..."
            : isRegistering
              ? "Sign up"
              : "Log in"}
        </button>

        <p className="text-center text-sm text-gray-400">
          {isRegistering ? "Already have an account?" : "New here?"}{" "}
          <button
            type="button"
            onClick={toggleMode}
            className="text-blue-400 hover:text-blue-300"
          >
            {isRegistering ? "Log in" : "Create account"}
          </button>
        </p>
      </form>
    </main>
  );
}