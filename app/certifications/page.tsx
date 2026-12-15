import { pageSeoMetadata } from "@/lib/seo-metadata";

import CertificationGrid from "@/components/certifications/CertificationGrid";
import PageLayout from "@/components/layouts/PageLayout";

export const metadata = pageSeoMetadata({
  path: "/certifications",
  title: "Certifications",
  description:
    "Professional certifications earned and planned across cloud computing, software engineering, and modern technologies.",
});

export default function CertificationsPage() {
  return (
    <PageLayout
      title="Professional Certifications"
      description="Professional certifications earned and planned across cloud computing, software engineering, and modern technologies."
    >
      <CertificationGrid />
    </PageLayout>
  );
}
