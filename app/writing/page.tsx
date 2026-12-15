import { pageSeoMetadata } from "@/lib/seo-metadata";

import ContributionsSection from "@/components/contributions/ContributionsSection";

export const metadata = pageSeoMetadata({
  path: "/writing",
  title: "Writing & Speaking",
  description:
    "Technical writing and conversations about software engineering, APIs, and developer infrastructure.",
});

export default function WritingPage() {
  return <ContributionsSection />;
}
