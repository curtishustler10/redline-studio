import type { Metadata } from 'next'
import { Bricolage_Grotesque, Sacramento } from 'next/font/google'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { LangProvider } from '@/components/lang-provider'

// Brand v3 "Rose & bordeaux": Bricolage Grotesque everywhere (800 only for the
// display instance, so every title is heavy like the posts), Sacramento for the
// single handwritten word.
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['800'],
})

const body = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
})

const hand = Sacramento({
  subsets: ['latin'],
  variable: '--font-hand',
  weight: ['400'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://redlinestudio.agency'),
  title: "Redline Studio · Agence digitale : sites, emails & pages produit qui vendent",
  description: "Agence digitale : sites, emails automatiques, pages produit, pubs et visibilité Google. Nous relions tout ce qui transforme vos visiteurs en clients.",
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: "Redline Studio · Agence digitale : sites, emails & pages produit qui vendent",
    description: "Agence digitale : sites, emails automatiques, pages produit, pubs et visibilité Google. Nous relions tout ce qui transforme vos visiteurs en clients.",
    siteName: 'Redline Studio',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Redline Studio · Agence digitale : sites, emails & pages produit qui vendent",
    description: "Agence digitale : sites, emails automatiques, pages produit, pubs et visibilité Google. Nous relions tout ce qui transforme vos visiteurs en clients.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body className="font-sans"><LangProvider>{children}</LangProvider><Analytics /></body>
    </html>
  )
}
