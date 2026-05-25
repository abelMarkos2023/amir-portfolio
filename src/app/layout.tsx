import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Amir — Applied Chemistry',
  description: 'Portfolio of Amir, Applied Chemistry educator and researcher seeking chemistry-related opportunities and scholarships.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
