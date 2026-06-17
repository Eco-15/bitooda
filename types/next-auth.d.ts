import type { DefaultSession } from "next-auth";
import type { AccountRole, AccountStatus } from "@/lib/accounts";

// Attach our local account fields to the Auth.js session + JWT.
declare module "next-auth" {
  interface Session {
    user: {
      accountId?: string;
      status?: AccountStatus;
      role?: AccountRole;
    } & DefaultSession["user"];
  }
}

// Note: the JWT side is read via a cast in lib/auth.ts — augmenting
// `next-auth/jwt` does not reliably merge across the @auth/core boundary in v5.
