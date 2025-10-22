import Link from 'next/link'

export default function FoundationsPage() {
  const sections = [
    {
      title: 'Color System',
      description: 'Explore the minimalist color palette with semantic color tokens.',
      href: '/foundations/color',
    },
    {
      title: 'Typography',
      description: 'View the complete typography scale with font sizes and weights.',
      href: '/foundations/typography',
    },
    {
      title: 'Spacing',
      description: 'Learn the 8px-based spacing scale and its usage guidelines.',
      href: '/foundations/spacing',
    },
    {
      title: 'Radius',
      description: 'Explore border radius tokens from 0px to 48px.',
      href: '/foundations/radius',
    },
    {
      title: 'Shadows & Elevation',
      description: 'Understand the elevation system and shadow hierarchy.',
      href: '/foundations/shadows',
    },
    {
      title: 'Motion & Animation',
      description: 'Learn about motion timings and animation guidelines.',
      href: '/foundations/motion',
    },
  ]

  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-4xl font-bold mb-4">Foundations</h1>
        <p className="text-lg text-ilwon-gray-700">
          Design foundations provide the core values and design decisions that inform all components and patterns.
          Start here to understand the design system's principles and core building blocks.
        </p>
      </section>

      {/* Foundation Sections Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section) => (
          <Link key={section.href} href={section.href}>
            <div className="p-6 border border-ilwon-gray-200 rounded-[var(--ilwon-corner-card)] hover:border-ilwon-gray-400 hover:shadow-sm transition-all cursor-pointer">
              <h2 className="text-xl font-bold mb-2 text-ilwon-black">{section.title}</h2>
              <p className="text-ilwon-gray-700">{section.description}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Getting Started Info */}
      <section className="bg-ilwon-gray-50 p-8 rounded-[var(--ilwon-corner-card)] border border-ilwon-gray-200">
        <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
        <p className="text-ilwon-gray-700 mb-4">
          The Ilwon Design System is built on a foundation of core design values. Here's what you need to know:
        </p>
        <ul className="space-y-3 text-ilwon-gray-700">
          <li className="flex gap-3">
            <span className="text-ilwon-black font-bold">1.</span>
            <span>Start with <strong>Color System</strong> to understand our minimalist palette</span>
          </li>
          <li className="flex gap-3">
            <span className="text-ilwon-black font-bold">2.</span>
            <span>Review <strong>Typography</strong> for text hierarchy and sizing</span>
          </li>
          <li className="flex gap-3">
            <span className="text-ilwon-black font-bold">3.</span>
            <span>Learn <strong>Spacing</strong> and how to maintain consistency with the 8px grid</span>
          </li>
          <li className="flex gap-3">
            <span className="text-ilwon-black font-bold">4.</span>
            <span>Explore remaining foundations to understand the complete system</span>
          </li>
        </ul>
      </section>

      {/* Design Philosophy */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Design Philosophy</h2>
        <div className="space-y-4 text-ilwon-gray-700">
          <div>
            <h3 className="font-bold text-ilwon-black mb-2">Minimalism with Premium Feel</h3>
            <p>
              We embrace simplicity with a restrained palette, generous whitespace, and carefully considered details.
              The design system feels premium through clarity and confidence, not decoration.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-ilwon-black mb-2">Accessibility First</h3>
            <p>
              Every design decision considers accessibility. We ensure WCAG AA compliance, keyboard navigation,
              and screen reader support across all components and patterns.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-ilwon-black mb-2">Consistency through Tokens</h3>
            <p>
              Design tokens are the single source of truth. By using tokens for colors, spacing, typography,
              and more, we ensure consistency across all platforms and implementations.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
