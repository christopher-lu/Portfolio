import { pageSeoMetadata } from "@/lib/seo-metadata";

import ContactSection from "@/components/contact/ContactSection";

export const metadata = pageSeoMetadata({
  path: "/contact",
  title: "Contact",
  description:
    "Get in touch with Christopher Lu for software engineering opportunities, collaborations, or professional networking.",
});

export default function ContactPage() {
  return <ContactSection />;
}
