import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

// Metadados
export const metadata: Metadata = {
  title: {
    default: 'Manasport Clube',
    template: '%s |  Manasport Clube'
  },
  description: 'Manasport Clube, transformar o teu corpo e alcançar os teus objetivos de fitness e marciais. Equipamentos modernos, treinos personalizados, resultados garantidos e instructores qualificados.',
  keywords: ['fitness', 'musculação', 'crossfit', 'jiu-jitsu', 'treino'],
  authors: [{ name: 'Manasport Clube'}],
  creator: ' Manasport Clube ',
  metadataBase: new URL('https://tu-dominio.vercel.app'), // ← ADICIONA O TEU DOMÍNIO AQUI
  openGraph: {
    type: 'website',
    locale: 'pt_AO',
    url: 'https://tu-dominio.vercel.app',
    siteName: ' Manasport Clube',
    title: ' Manasport Clube ',
    description: 'Transforma o teu corpo na Manasport Clube. Equipamentos modernos, treinos personalizados e resultados garantidos.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: ' Manasport Clube ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: ' Manasport Clube ',
    description: 'Transforma o teu corpo no melhor  de .',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // REMOVE viewport e themeColor daqui
}

// Viewport - MOVER PARA AQUI
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#dc2626', // Cor vermelha do teu site
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-AO">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}