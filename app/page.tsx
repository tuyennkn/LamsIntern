import type { Metadata } from "next"
import { ClientPage } from "./page.client"

export const metadata: Metadata = {
  title: "Home - LAMS Academy",
  description:
    "Advance your career with world-class online courses and professional development programs from LAMS Academy.",
  openGraph: {
    title: "Home - LAMS Academy",
    description: "Advance your career with world-class online courses",
    url: "https://lams.ac",
  },
}

export default function Home() {
  return (
    <ClientPage />
  )
}
