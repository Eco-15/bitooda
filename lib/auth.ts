import NextAuth from "next-auth";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";
import { upsertAccountFromEntra, type AccountRole, type AccountStatus } from "@/lib/accounts";

// Local-account fields we stash on the JWT (Auth.js JWT augmentation across the
// next-auth/@auth-core boundary is unreliable in v5, so we read via this cast).
type AccountClaims = { accountId?: string; status?: AccountStatus; role?: AccountRole };

// Auth.js v5 — login via Microsoft Entra External ID (CIAM).
// Identity is 100% Microsoft; we keep a local `accounts` row keyed by the Entra
// `oid`, stamped with our own status/role for approval + onboarding gating.
// Env: AUTH_SECRET, AUTH_MICROSOFT_ENTRA_ID_ID/_SECRET/_ISSUER (see KYC_ONBOARDING_PLAN.md).
export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true, // hosted on Netlify (non-Vercel) — trust the deployment host
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    MicrosoftEntraID({
      clientId: process.env.AUTH_MICROSOFT_ENTRA_ID_ID,
      clientSecret: process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET,
      // External ID issuer is the ciamlogin.com form — must be set explicitly.
      issuer: process.env.AUTH_MICROSOFT_ENTRA_ID_ISSUER,
    }),
  ],
  callbacks: {
    // Runs server-side. On first sign-in, upsert the account and stamp the token.
    async jwt({ token, account, profile }) {
      if (account && profile) {
        const p = profile as Record<string, unknown>;
        const entraOid = String(p.oid ?? token.sub ?? "");
        const email =
          (typeof p.email === "string" && p.email) ||
          (typeof p.preferred_username === "string" && p.preferred_username) ||
          null;
        const fullName = typeof p.name === "string" ? p.name : null;
        if (entraOid) {
          const acct = await upsertAccountFromEntra({ entraOid, email, fullName });
          const claims = token as AccountClaims;
          claims.accountId = acct.id;
          claims.status = acct.status;
          claims.role = acct.role;
        }
      }
      return token;
    },
    // Expose account id/status/role to the app via the session.
    async session({ session, token }) {
      const claims = token as AccountClaims;
      if (claims.accountId) session.user.accountId = claims.accountId;
      if (claims.status) session.user.status = claims.status;
      if (claims.role) session.user.role = claims.role;
      return session;
    },
  },
});
