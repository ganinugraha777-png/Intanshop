import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'INTANSHOP — A Smarter Way to Shop',
  description: 'Temukan produk yang tepat dengan cara yang lebih cerdas',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
