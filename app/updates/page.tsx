import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components/site-chrome";

export const metadata: Metadata = {
  title: "FamilyFlow updates",
  description: "What's new in FamilyFlow: chores, rewards and the family calendar, updated every week or two.",
};

/**
 * FamilyFlow release notes. The list lives in the app repo
 * (family-wall-calendar src/lib/updates.ts) and is read from its public
 * /api/updates, so Olive's "what's new" and this page always match.
 * Refreshed hourly.
 */
type Update = { id: string; date: string; title: string; summary: string; points: string[] };

async function loadUpdates(): Promise<Update[]> {
  try {
    const res = await fetch("https://familyflow.ashurose.com/api/updates", { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const data = (await res.json()) as { updates?: Update[] };
    return Array.isArray(data.updates) ? data.updates : [];
  } catch {
    return [];
  }
}

export default async function UpdatesPage() {
  const updates = await loadUpdates();
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <p className="text-sm font-semibold uppercase text-sky">FamilyFlow</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl">What&apos;s new</h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
          FamilyFlow gets better every week or two, mostly from what families tell us. Here&apos;s what changed.
        </p>

        {updates.length === 0 ? (
          <p className="mt-12 rounded-[1.5rem] border border-line bg-card p-6 text-muted">
            The update list is taking a moment to load. Please check back soon.
          </p>
        ) : (
          <ol className="mt-12 space-y-8">
            {updates.map((u) => (
              <li key={u.id} id={u.id} className="scroll-mt-24 rounded-[1.5rem] border border-line bg-card p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase text-cta">
                  <a href={`#${u.id}`} className="hover:underline">
                    {u.date}
                  </a>
                </p>
                <h2 className="mt-2 text-2xl font-bold">{u.title}</h2>
                <p className="mt-3 leading-7 text-muted">{u.summary}</p>
                {u.points.length ? (
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
                    {u.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        )}

        <p className="mt-12 text-muted">
          Have an idea? In FamilyFlow, open <strong>Settings → Help &amp; feedback</strong>, or ask Olive.{" "}
          <Link href="/" className="font-semibold text-cta hover:underline">
            Back to FamilyFlow
          </Link>
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
