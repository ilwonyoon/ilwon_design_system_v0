import type { Metadata } from 'next'
import '../styles/globals.css'
import Sidebar from '@/components/Sidebar'

export const metadata: Metadata = {
  title: 'Ilwon Design System',
  description: 'A minimalist design system with black primary color, built for multi-platform consistency.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex h-screen">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-4xl mx-auto px-8 py-12">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  )
}
