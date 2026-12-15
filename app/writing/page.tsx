import type { Metadata } from "next";

import ContributionsSection from "@/components/contributions/ContributionsSection";

export const metadata: Metadata = {
  title: "Writing & Speaking | Christopher Lu",
  description:
    "Technical writing and conversations about software engineering, APIs, and developer infrastructure.",
};

export default function WritingPage() {
  return <ContributionsSection />;
}
