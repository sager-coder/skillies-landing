import type { Metadata } from "next";

/** Private prospect sandboxes are Skillies demos, not School pages. */
export const metadata: Metadata = {
  title: {
    default: "Skillies business demo",
    template: "%s",
  },
  robots: { index: false, follow: false },
};

export default function BusinessDemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
