import { pageSeoMetadata } from "@/lib/seo-metadata";
import EducationSection from "@/components/education/EducationSection";

export const metadata = pageSeoMetadata({
  path: "/education",
  title: "Education",
  description:
    "Christopher Lu’s education and training, from a biology degree to full-stack software engineering.",
});

export default function EducationPage() {
  return <EducationSection />;
}
