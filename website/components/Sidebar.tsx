'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMemo } from 'react'

const navigation = [
  {
    title: 'Foundations',
    items: [
      { label: 'Getting Started', href: '/foundations' },
      { label: 'Color System', href: '/foundations/color' },
      { label: 'Typography', href: '/foundations/typography' },
      { label: 'Spacing', href: '/foundations/spacing' },
      { label: 'Radius', href: '/foundations/radius' },
      { label: 'Shadows & Elevation', href: '/foundations/shadows' },
      { label: 'Motion & Animation', href: '/foundations/motion' },
    ],
  },
  {
    title: 'Components',
    items: [
      { label: 'Overview', href: '/components' },
      { label: 'Button', href: '/components/button' },
      { label: 'Input', href: '/components/input' },
      { label: 'Card', href: '/components/card' },
    ],
  },
  {
    title: 'Tokens',
    items: [
      { label: 'Overview', href: '/tokens' },
      { label: 'Color Tokens', href: '/tokens/color' },
      { label: 'Spacing Tokens', href: '/tokens/spacing' },
      { label: 'Typography Tokens', href: '/tokens/typography' },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/' || href === '/foundations' || href === '/components' || href === '/tokens') {
      return pathname === href || pathname.startsWith(href + '/')
    }
    return pathname === href
  }

  return (
    <aside className="w-80 border-r border-ilwon-gray-200 bg-ilwon-white overflow-y-auto sticky top-0 h-screen">
      <div className="p-6">
        {/* Logo/Title */}
        <Link href="/">
          <h1 className="text-2xl font-bold text-ilwon-black mb-8 hover:text-ilwon-gray-600 transition-colors">
            Ilwon
          </h1>
        </Link>

        {/* Navigation Sections */}
        <nav className="space-y-8">
          {navigation.map((section) => (
            <div key={section.title}>
              <h2 className="text-sm font-bold text-ilwon-gray-900 uppercase tracking-wide mb-3">
                {section.title}
              </h2>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                        isActive(item.href)
                          ? 'bg-ilwon-gray-100 text-ilwon-black font-medium'
                          : 'text-ilwon-gray-700 hover:bg-ilwon-gray-50'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  )
}
