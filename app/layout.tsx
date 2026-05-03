import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "BreakGuard – Detect Breaking Changes Automatically",
  description: "Analyzes git commits and pull requests to flag breaking changes before they reach production. Built for engineering teams and API maintainers."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="071644d4-7dba-4fde-9625-fc90e8c8d09f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
