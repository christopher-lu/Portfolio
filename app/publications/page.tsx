import { pageSeoMetadata } from "@/lib/seo-metadata";
import PageLayout from "@/components/layouts/PageLayout";

import PublicationsList from "@/components/publications/PublicationsList";

export const metadata = pageSeoMetadata({
  path: "/publications",
  title: "Publications",
  description:
    "Browse Christopher Lu’s research, technical writing, and professional publications.",
});

export default function PublicationsPage() {
  return (
    <PageLayout
      eyebrow="Publications"
      title="Publications"
      description="Research, technical writing, and professional publications."
    >
      <PublicationsList />
    </PageLayout>
  );
}
