import Link from 'next/link'

export default function ComponentsPage() {
  const components = [
    {
      name: 'Button',
      description: 'Primary action element with multiple variants and states.',
      href: '/components/button',
    },
    {
      name: 'Input',
      description: 'Text input field with validation states and accessibility support.',
      href: '/components/input',
    },
    {
      name: 'Card',
      description: 'Container component for grouping related content.',
      href: '/components/card',
    },
  ]

  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-4xl font-bold mb-4">Components</h1>
        <p className="text-lg text-ilwon-gray-700">
          Components are reusable UI elements built on the design foundations. Each component has multiple variants,
          states, and interaction patterns documented below.
        </p>
      </section>

      {/* Components Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {components.map((component) => (
          <Link key={component.href} href={component.href}>
            <div className="p-6 border border-ilwon-gray-200 rounded-[var(--ilwon-corner-card)] hover:border-ilwon-gray-400 hover:shadow-sm transition-all cursor-pointer">
              <h2 className="text-xl font-bold mb-2 text-ilwon-black">{component.name}</h2>
              <p className="text-ilwon-gray-700">{component.description}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Coming Soon Notice */}
      <section className="bg-ilwon-gray-50 p-8 rounded-[var(--ilwon-corner-card)] border border-ilwon-gray-200">
        <h2 className="text-xl font-bold mb-2">More Components Coming Soon</h2>
        <p className="text-ilwon-gray-700">
          Additional components like modals, dropdowns, tables, and more are being built and documented.
        </p>
      </section>
    </div>
  )
}
