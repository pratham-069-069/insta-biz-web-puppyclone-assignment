"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { getPuppy } from "@/lib/puppies";
import { db, ensureSchema } from "@/db";
import { enquiries, type NewEnquiry } from "@/db/schema";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(80),
  phone: z
    .string()
    .trim()
    .min(1, "Please add a phone or WhatsApp number.")
    .regex(/^\+?[\d\s()-]{7,20}$/, "That number doesn't look right — include the country code, e.g. +971 50 123 4567."),
  email: z
    .union([z.literal(""), z.string().trim().email("That email doesn't look right.")])
    .optional()
    .default(""),
  area: z.string().trim().max(80).optional().default(""),
  puppyId: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().max(2000, "Please keep your message under 2000 characters.").optional().default(""),
  source: z.enum(["puppy", "contact"]).default("puppy"),
  // Honeypot: real people never see or fill this.
  website: z.string().max(0).optional().default(""),
});

export type EnquiryFields = "name" | "phone" | "email" | "area" | "message";

export interface EnquiryState {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<EnquiryFields, string>>;
  values?: Partial<Record<EnquiryFields | "puppyId", string>>;
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const raw = Object.fromEntries(
    ["name", "phone", "email", "area", "puppyId", "message", "source", "website"].map((k) => [
      k,
      typeof formData.get(k) === "string" ? (formData.get(k) as string) : "",
    ]),
  );

  // Bots that fill the honeypot get a quiet "success" and nothing is stored.
  if (raw.website) return { status: "success" };

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const errors: EnquiryState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as EnquiryFields;
      if (key && !errors[key]) errors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors,
      values: raw as EnquiryState["values"],
    };
  }

  const data = parsed.data;
  // Only keep puppy ids that match a real listing.
  const puppy = data.puppyId ? getPuppy(data.puppyId) : undefined;
  const userAgent = (await headers()).get("user-agent")?.slice(0, 300) ?? null;
  const row: NewEnquiry = {
    source: data.source,
    name: data.name,
    phone: data.phone,
    email: data.email || null,
    area: data.area || null,
    puppyId: puppy?.slug ?? null,
    message: data.message || null,
    userAgent,
  };

  if (!db) {
    // No DATABASE_URL (local development): log instead of storing.
    console.log("[enquiry]", row);
    return { status: "success" };
  }

  try {
    await ensureSchema();
    await db.insert(enquiries).values(row);
    return { status: "success" };
  } catch (err) {
    // Log the details server-side only; never send them to the browser.
    console.error("[enquiry] failed to save", err);
    return {
      status: "error",
      message: "Sorry — we couldn't send that just now. Please try again, or message us on WhatsApp.",
      values: raw as EnquiryState["values"],
    };
  }
}
