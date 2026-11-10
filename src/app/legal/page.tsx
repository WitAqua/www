import LegalPage from "@/components/legal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal",
  description: "Legal information for WitAqua.",
};

export default function Legal() {
  return <LegalPage lang="en" />;
}
