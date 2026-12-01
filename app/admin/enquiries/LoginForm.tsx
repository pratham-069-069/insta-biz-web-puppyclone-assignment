"use client";

import { useActionState } from "react";
import { login, type LoginState } from "./actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="card-ink mx-auto mt-8 max-w-sm space-y-4 p-6">
      <div>
        <label htmlFor="admin-password" className="mb-1.5 block text-sm font-semibold">
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "admin-err" : undefined}
          className="field"
        />
      </div>
      {state.error && (
        <p id="admin-err" role="alert" className="text-sm font-semibold text-[#b3261e]">
          {state.error}
        </p>
      )}
      <button type="submit" className="btn btn-primary w-full" disabled={pending}>
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
