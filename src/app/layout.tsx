import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Meu Site',
  description: 'Aprendendo Next',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <html lang="pt-br">
      <body>
        {children}
      </body>
    </html>
  )
}
