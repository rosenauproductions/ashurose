/** Sign-up lives in the FamilyFlow app. Parents pick Google or an email code there. */
export const TRIAL_URL = "https://familyflow.ashurose.com/login?as=parent";

export function TrialCta({ variant }: { variant: "light" | "on-cta" }) {
  const primary =
    variant === "light"
      ? "inline-flex rounded-full bg-cta px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
      : "inline-flex rounded-full bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-frost";
  const secondary =
    variant === "light"
      ? "inline-flex rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold hover:bg-frost"
      : "inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10";
  const note = variant === "light" ? "text-muted" : "text-white/85";

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <a className={primary} href={TRIAL_URL}>
          Start free trial
        </a>
        <a className={secondary} href="#pricing">
          See plans
        </a>
      </div>
      <p className={`mt-3 text-sm ${note}`}>30 days free. No card needed to start.</p>
    </div>
  );
}
