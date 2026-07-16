import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Skillies Tools",
    template: "%s",
  },
  description:
    "Live-data tools from Skillies for publishers, founders, and operators.",
};

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
