import Link from 'next/link'

export default function TokensPage() {
  const tokenCategories = [
    {
      name: 'Color Tokens',
      description: 'Primitive and semantic color tokens for all UI elements.',
      href: '/tokens/color',
    },
    {
      name: 'Spacing Tokens',
      description: 'Complete spacing scale based on the 8px grid system.',
      href: '/tokens/spacing',
    },
    {
      name: 'Typography Tokens',
      description: 'Font sizes, weights, and line heights for the design system.',
      href: '/tokens/typography',
    },
  ]

  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-4xl font-bold mb-4">Design Tokens</h1>
        <p className="text-lg text-ilwon-gray-700">
          Design tokens are the single source of truth for design values. They can be exported in multiple formats
          (JSON, CSS variables, TypeScript) for use in any framework or platform.
        </p>
      </section>

      {/* Token Categories Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tokenCategories.map((category) => (
          <Link key={category.href} href={category.href}>
            <div className="p-6 border border-ilwon-gray-200 rounded-[var(--ilwon-corner-card)] hover:border-ilwon-gray-400 hover:shadow-sm transition-all cursor-pointer">
              <h2 className="text-xl font-bold mb-2 text-ilwon-black">{category.name}</h2>
              <p className="text-ilwon-gray-700">{category.description}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* How to Use Tokens */}
      <section className="bg-ilwon-gray-50 p-8 rounded-[var(--ilwon-corner-card)] border border-ilwon-gray-200 space-y-4">
        <h2 className="text-2xl font-bold">How to Use Tokens</h2>

        <div>
          <h3 className="font-bold text-ilwon-black mb-2">In CSS</h3>
          <pre className="bg-ilwon-black text-white p-4 rounded-[var(--ilwon-corner-button)] text-sm overflow-x-auto">
{`button {
  background-color: var(--ilwon-bg-primary);
  color: var(--ilwon-text-primary);
  padding: var(--ilwon-button-padding-md);
  border-radius: var(--ilwon-corner-button);
}`}
          </pre>
        </div>

        <div>
          <h3 className="font-bold text-ilwon-black mb-2">In Tailwind Config</h3>
          <pre className="bg-ilwon-black text-white p-4 rounded-[var(--ilwon-corner-button)] text-sm overflow-x-auto">
{`theme: {
  extend: {
    colors: {
      'ilwon-black': '#000000',
      'ilwon-gray-900': '#212121',
    },
    spacing: {
      'ilwon-md': '16px',
    },
  },
}`}
          </pre>
        </div>
      </section>

      {/* Token Information */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Token Hierarchy</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-ilwon-gray-300 pl-4">
            <h3 className="font-bold text-ilwon-black mb-2">Primitive Tokens</h3>
            <p className="text-ilwon-gray-700">
              Raw design values (e.g., #000000, 16px, 12px). These are the foundation of the system.
            </p>
          </div>
          <div className="border-l-4 border-ilwon-gray-400 pl-4">
            <h3 className="font-bold text-ilwon-black mb-2">Semantic Tokens</h3>
            <p className="text-ilwon-gray-700">
              Usage-based tokens (e.g., --ilwon-bg-primary, --ilwon-text-primary). These reference primitive tokens
              and provide context.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
