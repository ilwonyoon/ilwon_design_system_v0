import Link from 'next/link'

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="space-y-4">
        <h1 className="text-5xl font-bold text-ilwon-black">
          Ilwon Design System
        </h1>
        <p className="text-xl text-ilwon-gray-700 max-w-2xl">
          A comprehensive, minimalist design system with a black primary color palette,
          built for multi-platform consistency. Explore foundations, components, and tokens.
        </p>
      </section>

      {/* Quick Links Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {/* Foundations Card */}
        <Link href="/foundations">
          <div className="p-8 border border-ilwon-gray-200 rounded-[var(--ilwon-corner-card)] hover:border-ilwon-gray-300 hover:shadow-md transition-all cursor-pointer h-full">
            <div className="text-3xl mb-4">📖</div>
            <h2 className="text-2xl font-bold mb-3 text-ilwon-black">Foundations</h2>
            <p className="text-ilwon-gray-700">
              Learn about design principles, colors, typography, spacing, and other core design values.
            </p>
          </div>
        </Link>

        {/* Components Card */}
        <Link href="/components">
          <div className="p-8 border border-ilwon-gray-200 rounded-[var(--ilwon-corner-card)] hover:border-ilwon-gray-300 hover:shadow-md transition-all cursor-pointer h-full">
            <div className="text-3xl mb-4">🧩</div>
            <h2 className="text-2xl font-bold mb-3 text-ilwon-black">Components</h2>
            <p className="text-ilwon-gray-700">
              Explore interactive component showcases with live previews and code examples.
            </p>
          </div>
        </Link>

        {/* Tokens Card */}
        <Link href="/tokens">
          <div className="p-8 border border-ilwon-gray-200 rounded-[var(--ilwon-corner-card)] hover:border-ilwon-gray-300 hover:shadow-md transition-all cursor-pointer h-full">
            <div className="text-3xl mb-4">🎨</div>
            <h2 className="text-2xl font-bold mb-3 text-ilwon-black">Tokens</h2>
            <p className="text-ilwon-gray-700">
              Reference all design tokens with copy-to-clipboard functionality and export formats.
            </p>
          </div>
        </Link>
      </section>

      {/* Key Features Section */}
      <section className="space-y-6 mt-12 pt-12 border-t border-ilwon-gray-200">
        <h2 className="text-3xl font-bold">Key Features</h2>
        <ul className="space-y-3 text-ilwon-gray-700">
          <li className="flex gap-3">
            <span className="text-ilwon-black font-bold">✓</span>
            <span><strong>Minimalist Design:</strong> Restrained palette with generous whitespace</span>
          </li>
          <li className="flex gap-3">
            <span className="text-ilwon-black font-bold">✓</span>
            <span><strong>Accessible:</strong> WCAG AA compliance, keyboard navigation, screen reader support</span>
          </li>
          <li className="flex gap-3">
            <span className="text-ilwon-black font-bold">✓</span>
            <span><strong>Consistent:</strong> 8px grid system, semantic tokens, comprehensive guidelines</span>
          </li>
          <li className="flex gap-3">
            <span className="text-ilwon-black font-bold">✓</span>
            <span><strong>Multi-Platform:</strong> Web, iOS, Android, and React Native support</span>
          </li>
          <li className="flex gap-3">
            <span className="text-ilwon-black font-bold">✓</span>
            <span><strong>Framework-Agnostic:</strong> Works with React, Vue, Angular, and more</span>
          </li>
        </ul>
      </section>

      {/* Version Info */}
      <section className="mt-12 pt-8 border-t border-ilwon-gray-200 text-sm text-ilwon-gray-600">
        <p><strong>Version:</strong> 1.1.0</p>
        <p><strong>Status:</strong> Production Ready</p>
        <p className="mt-2">
          Last updated: October 22, 2025
        </p>
      </section>
    </div>
  )
}
