import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Sidebar } from "@/components/desk/Sidebar";

// Live-data dashboard: always render on the server, never prerender at build.
export const dynamic = "force-dynamic";

// Internal team desk. Gated to admin role (team = admin for v1). Status is
// ignored here — team members bypass the client KYC onboarding flow.
export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (session.user.role !== "admin") redirect("/portal");

  return (
    <div className="min-h-screen bg-panel">
      <Sidebar />
      <div className="pl-[15rem]">{children}</div>
    </div>
  );
}
