export interface NavLinkItem {
  id: number;
  label: string;
  path: string;
}

export const navLinks: NavLinkItem[] = [
  {
    id: 1,
    label: "Home",
    path: "/home",
  },
  {
    id: 2,
    label: "About",
    path: "/about",
  },
  {
    id: 3,
    label: "Expertise",
    path: "/expertise",
  },
  {
    id: 4,
    label: "Work",
    path: "/projects",
  },
];