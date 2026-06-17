"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Suppresses the public site chrome (Nav/Footer/Loader) on the internal /desk app,
// which renders its own full-screen shell. Keeps the chrome components untouched.
export function HideOnDesk({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/desk")) return null;
  return <>{children}</>;
}
