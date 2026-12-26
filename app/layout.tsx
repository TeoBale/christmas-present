import { Caveat, Fraunces, Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const handwriting = Caveat({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-handwriting",
})

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="it"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        display.variable,
        handwriting.variable
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "600",
})

const title = "Buon Natale, Pythonik!"
const description = "Un regalo da Momo, da aprire sul computer."
const domain =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
const siteUrl =
  process.env.SITE_URL ??
  (domain
    ? `https://${domain}`
    : `http://localhost:${process.env.PORT ?? 3000}`)

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "it_IT" },
}
