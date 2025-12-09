import type { Metadata } from "next"
import { ContactClientPage } from "./page.client"

export const metadata: Metadata = {
  title: "Contact Us - LAMS Academy",
  description:
    "Get in touch with LAMS Academy. We're here to answer your questions about our programs and admission process.",
  openGraph: {
    title: "Contact Us - LAMS Academy",
    description: "Contact LAMS Academy for more information",
    url: "https://lams.ac/contact",
  },
}

export default function ContactPage() {
  return <ContactClientPage />
}
