import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'OnlineFood — demonstração de portfólio',
  description: 'Demo fictícia de uma plataforma de pedidos para restaurantes.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
