import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the GOGO team about destinations, travel packages, or general questions.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
