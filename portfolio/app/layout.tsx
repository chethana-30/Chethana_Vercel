import './globals.css'
import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/theme-provider'

export const metadata: Metadata = {
  title: 'Chethana S - Lead QA Automation Engineer',
  description: 'Lead QA Automation Engineer with 5+ years of experience in building automation frameworks, leading QA teams, and driving quality engineering culture in enterprise environments.',
  keywords: ['QA Automation', 'Test Automation', 'Playwright', 'Selenium', 'Python', 'Jenkins', 'Quality Assurance'],
  authors: [{ name: 'Chethana S' }],
  openGraph: {
    title: 'Chethana S - Lead QA Automation Engineer',
    description: 'Lead QA Automation Engineer with expertise in Python, Playwright, and automation frameworks',
    url: 'https://chethana-portfolio.vercel.app',
    siteName: 'Chethana S Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chethana S - Lead QA Automation Engineer',
    description: 'Lead QA Automation Engineer with expertise in Python, Playwright, and automation frameworks',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}