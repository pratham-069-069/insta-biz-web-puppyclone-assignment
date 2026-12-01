import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { desc } from "drizzle-orm";
import { db, ensureSchema } from "@/db";
import { enquiries, type Enquiry } from "@/db/schema";
import { adminEnabled, isAdmin } from "@/lib/admin-auth";
import { getPuppy } from "@/lib/puppies";
import { LoginForm } from "./LoginForm";
import { logout } from "./actions";

export const metadata: Metadata = {
  title: "Enquiries",
  robots: { index: false, follow: false },
};

export default function AdminEnquiriesPage() {
  return (
    <section className="bg-cream bg-paper py-12 md:py-16">
      <div className="container-tp">
        <h1 className="font-plush text-4xl font-black md:text-5xl">Enquiries</h1>
        <Suspense fallback={<p className="mt-6 text-cocoa-soft">Loading…</p>}>
          <AdminContent />
        </Suspense>
      </div>
    </section>
  );
}

async function AdminContent() {
  // Always decide at request time (env vars and cookies can change after build).
  await connection();
  if (!adminEnabled()) {
    return <p className="mt-6 text-lg text-cocoa-soft">Admin disabled. Set ADMIN_PASSWORD to turn it on.</p>;
  }
  if (!(await isAdmin())) {
    return (
      <>
        <p className="mt-4 text-cocoa-soft">Sign in to see enquiries from the website.</p>
        <LoginForm />
      </>
    );
  }

  let rows: Enquiry[] = [];
  let problem: string | null = null;
  if (!db) {
    problem = "No database configured (DATABASE_URL is not set), so enquiries are only logged to the server console.";
  } else {
    try {
      await ensureSchema();
      rows = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(100);
    } catch (err) {
      console.error("[admin] failed to load enquiries", err);
      problem = "Couldn't load enquiries from the database. Check the server logs.";
    }
  }

  return (
    <>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-cocoa-soft">Latest {rows.length} enquiries (newest first, up to 100).</p>
        <form action={logout}>
          <button type="submit" className="btn btn-ghost btn-sm">
            Sign out
          </button>
        </form>
      </div>
      {problem ? (
        <p role="alert" className="card-ink mt-6 p-5">
          {problem}
        </p>
      ) : rows.length === 0 ? (
        <p className="card-ink mt-6 p-5">No enquiries yet.</p>
      ) : (
        <div className="card-ink mt-6 overflow-x-auto">
          <table className="w-full min-w-[56rem] text-left text-sm">
            <thead className="border-b-2 border-cocoa/20 font-hand text-cocoa-soft">
              <tr>
                {["Received", "Source", "Name", "Phone", "Email", "Area", "Puppy", "Message"].map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-cocoa/10 align-top">
                  <td className="px-4 py-3 whitespace-nowrap">
                    {r.createdAt.toLocaleString("en-GB", { timeZone: "Asia/Dubai", dateStyle: "medium", timeStyle: "short" })}
                  </td>
                  <td className="px-4 py-3">{r.source}</td>
                  <td className="px-4 py-3 font-semibold">{r.name}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <a className="text-rust underline" href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>
                      {r.phone}
                    </a>
                  </td>
                  <td className="px-4 py-3">{r.email ?? "—"}</td>
                  <td className="px-4 py-3">{r.area ?? "—"}</td>
                  <td className="px-4 py-3">
                    {r.puppyId ? (
                      <a className="text-rust underline" href={`/puppies/${r.puppyId}`}>
                        {getPuppy(r.puppyId)?.displayName ?? r.puppyId}
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="max-w-xs px-4 py-3 whitespace-pre-wrap">{r.message ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
