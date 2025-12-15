import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Dhruv Rane - Data Analyst & Aspiring Data Scientist",
  description:
    "Early-career data professional with certifications in Oracle Cloud Infrastructure Data Science and AWS fundamentals. Building data-driven solutions using Python, SQL, Machine Learning, and Cloud platforms.",
  keywords: ["Data Analyst", "Data Science", "Machine Learning", "AWS", "Oracle Cloud", "Python", "SQL"],
  authors: [{ name: "Dhruv Rane" }],
  openGraph: {
    title: "Dhruv Rane - Data Analyst & Aspiring Data Scientist",
    description:
      "Early-career data professional with certifications in Oracle Cloud Infrastructure Data Science and AWS fundamentals.",
    type: "website",
  },
  generator: "v0.app",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
