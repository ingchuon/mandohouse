// src/app/layout.tsx
import type { Metadata, Viewport } from 'next'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from '@/components/ThemeProvider'
import { SCHOOL_CONFIG } from '@/lib/config'
// ฝังฟอนต์ไว้ในโปรเจกต์ (self-host) แทน next/font/google เพื่อไม่ให้ build พึ่ง Google Fonts
import '@fontsource-variable/noto-sans-thai/wght.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'TutorCloud — ระบบหลังบ้านสถาบันสอนพิเศษ',
  description: 'ระบบจัดการสถาบันสอนพิเศษครบวงจร นักเรียน ครู ตารางสอน และการเงิน',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'TutorCloud',
  },
}

export const viewport: Viewport = {
  themeColor: SCHOOL_CONFIG.primaryColor,
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <head>
        <link rel="apple-touch-icon" href="/icon-192.png?v=3" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="TutorCloud" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="font-sans bg-surface dark:bg-[#1a2030] text-gray-900 dark:text-gray-100 antialiased">
        <ThemeProvider>
          {children}
          <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        </ThemeProvider>
      </body>
    </html>
  )
}
