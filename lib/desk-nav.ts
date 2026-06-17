export type DeskNavItem = { label: string; href: string };

// Sidebar navigation for the internal desk.
export const DESK_NAV: DeskNavItem[] = [
  { label: "Home", href: "/desk" },
  { label: "Clients", href: "/desk/clients" },
  { label: "People", href: "/desk/people" },
  { label: "Investors", href: "/desk/investors" },
  { label: "Tasks", href: "/desk/tasks" },
  { label: "Onboarding", href: "/desk/onboarding" },
];
