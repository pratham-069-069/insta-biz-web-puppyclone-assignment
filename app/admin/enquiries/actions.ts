"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, adminEnabled, checkPassword, makeSessionValue, sessionCookieOptions } from "@/lib/admin-auth";

export interface LoginState {
  error?: string;
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!adminEnabled()) return { error: "Admin is disabled." };
  const password = formData.get("password");
  if (typeof password !== "string" || !checkPassword(password)) {
    // Small delay to slow down guessing.
    await new Promise((r) => setTimeout(r, 600));
    return { error: "That password isn't right." };
  }
  (await cookies()).set(ADMIN_COOKIE, makeSessionValue(), sessionCookieOptions);
  redirect("/admin/enquiries");
}

export async function logout() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin/enquiries");
}
