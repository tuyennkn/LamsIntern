import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Header } from "@/src/components/layout/header"
import { Footer } from "@/src/components/layout/footer"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "LAMS Academy - Online Education & Professional Development",
  description:
    "LAMS Academy offers flexible, affordable online courses in business, technology, science, and professional development for learners worldwide.",
  keywords: ["online education", "professional development", "courses", "certification", "London academy"],
  authors: [{ name: "LAMS Academy" }],
  creator: "LAMS Academy",
  publisher: "LAMS Academy",
  formatDetection: {
    email: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lams.ac",
    siteName: "LAMS Academy",
    title: "LAMS Academy - Online Education & Professional Development",
    description: "World-class online courses and professional development programs",
  },
  twitter: {
    card: "summary_large_image",
    title: "LAMS Academy",
    description: "World-class online education platform",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#dc2626" },
    { media: "(prefers-color-scheme: dark)", color: "#ec4899" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
