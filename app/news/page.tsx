import type { Metadata } from "next"
import { NewsClientPage } from "./page.client"
export const metadata: Metadata = {
  title: "News & Updates - LAMS Academy",
  description: "Stay informed about LAMS Academy's latest developments, programs, achievements, and educational news.",
  openGraph: {
    title: "News & Updates - LAMS Academy",
    description: "Latest news and updates from LAMS Academy",
    url: "https://lams.ac/news",
  },
}

export default function News() {
  return (
    <NewsClientPage />
  )
}
