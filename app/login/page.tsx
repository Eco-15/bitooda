import { signIn } from "@/lib/auth";
import { Section, Eyebrow } from "@/components/Section";

// Gated-access entry point. A server action triggers the Entra hosted sign-in.
export default function LoginPage() {
  return (
    <Section className="min-h-[70vh] flex items-center">
      <div className="max-w-md">
        <Eyebrow>Client access</Eyebrow>
        <h1 className="mt-4 text-4xl tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
          Sign in
        </h1>
        <p className="mt-4 text-muted">
          Access to the BitOoda client portal is gated. Sign in with Microsoft to
          create or continue your account; new accounts are reviewed before onboarding.
        </p>

        <form
          className="mt-8"
          action={async () => {
            "use server";
            await signIn("microsoft-entra-id", { redirectTo: "/portal" });
          }}
        >
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium tracking-tight transition-colors duration-200 rounded-none bg-ink text-paper hover:bg-muted"
          >
            Continue with Microsoft
          </button>
        </form>
      </div>
    </Section>
  );
}
