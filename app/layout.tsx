import './globals.css'
import type { Metadata } from 'next'
import { Inter, Bricolage_Grotesque } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import { SITE_URL } from '@/app/lib/site-data'
import { pageMeta } from '@/app/lib/seo'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    title: 'Inferaform — Google & Meta Ads + AI Lead Follow-up',
    description: 'Pronto texts back the calls and enquiries you miss, in your business’s name, books them into your calendar and rings you to connect. We also run Google and Meta ads.',
    path: '/',
  }),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-screen">
        {children}
        <Toaster position="top-center" richColors />
        <Analytics />
      </body>
    </html>
  )
}