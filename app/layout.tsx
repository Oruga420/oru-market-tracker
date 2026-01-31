import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Market Tracker (Paper, Live Alerts)',
  description: 'Crypto + stocks watch, signals, paper tracking',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>{children}</body>
    </html>
  )
}
