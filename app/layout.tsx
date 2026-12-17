import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "HY Tech Media Hub - Your Digital Growth Partner",
  description: "Digital marketing & creative agency specializing in social media, video production, and branding.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">{children}</body>
    </html>
  )
}
