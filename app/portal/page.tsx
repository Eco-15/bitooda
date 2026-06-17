import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/lib/auth";
import { Section, Eyebrow } from "@/components/Section";
import { getAccount } from "@/lib/accounts";

export const dynamic = "force-dynamic";

function SignOut() {
  return (
    <form
      className="mt-10"
      action={async () => {
        "use server";
        await signOut({ redirectTo: "/" });
      }}
    >
      <button
        type="submit"
        className="rounded-none border border-ink px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        Sign out
      </button>
    </form>
  );
}

// Authenticated client landing. Routes by the live account status (not the JWT,
// which can be stale after an approval/onboarding change).
export default async function PortalPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const account = session.user.accountId ? await getAccount(session.user.accountId) : null;
  const status = account?.status ?? "pending";

  // Team members (admins) get a shortcut into the desk.
  if (account?.role === "admin") {
    return (
      <Section className="min-h-[70vh]">
        <Eyebrow>BitOoda</Eyebrow>
        <h1 className="display mt-4 text-4xl">Welcome{account.full_name ? `, ${account.full_name}` : ""}</h1>
        <p className="mt-4 text-muted">You have team access.</p>
        <Link href="/desk" className="mt-8 inline-block bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:bg-muted">
          Open the desk →
        </Link>
        <SignOut />
      </Section>
    );
  }

  if (status === "approved") redirect("/portal/onboarding");

  return (
    <Section className="min-h-[70vh]">
      <Eyebrow>Client portal</Eyebrow>
      <h1 className="display mt-4 text-4xl">
        {account?.full_name ? `Welcome, ${account.full_name}` : "Welcome"}
      </h1>

      {status === "pending" ? (
        <p className="mt-5 max-w-md text-muted">
          Your account is <strong>pending review</strong>. A BitOoda administrator will approve access shortly —
          you&apos;ll be guided through onboarding once approved.
        </p>
      ) : status === "rejected" ? (
        <p className="mt-5 max-w-md text-muted">
          Your account application was not approved at this time. Please contact your BitOoda representative.
        </p>
      ) : (
        <p className="mt-5 max-w-md text-muted">
          Onboarding complete — your account is active. Welcome to BitOoda.
        </p>
      )}

      <dl className="mt-8 grid max-w-md grid-cols-[8rem_1fr] gap-y-2 text-sm">
        <dt className="text-faint">Email</dt>
        <dd className="text-ink">{account?.email ?? session.user.email ?? "—"}</dd>
        <dt className="text-faint">Status</dt>
        <dd className="capitalize text-ink">{status}</dd>
      </dl>

      <SignOut />
    </Section>
  );
}
