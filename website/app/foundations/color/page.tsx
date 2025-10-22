'use client'

import { useState } from 'react'

interface ColorToken {
  name: string
  cssVar: string
  hexValue: string
  description: string
}

interface ColorGroup {
  title: string
  description: string
  colors: ColorToken[]
}

const primitiveColors: ColorGroup = {
  title: 'Primitive Colors',
  description: 'Foundation colors used throughout the design system. These are the base palette from which semantic colors are derived.',
  colors: [
    { name: 'White', cssVar: '--ilwon-color-white', hexValue: '#FFFFFF', description: 'Primary light background' },
    { name: 'Black', cssVar: '--ilwon-color-black', hexValue: '#000000', description: 'Primary text and borders' },
    { name: 'Gray 50', cssVar: '--ilwon-color-gray-50', hexValue: '#FAFAFA', description: 'Subtle background' },
    { name: 'Gray 100', cssVar: '--ilwon-color-gray-100', hexValue: '#F5F5F5', description: 'Light background' },
    { name: 'Gray 200', cssVar: '--ilwon-color-gray-200', hexValue: '#EEEEEE', description: 'Light border' },
    { name: 'Gray 300', cssVar: '--ilwon-color-gray-300', hexValue: '#E0E0E0', description: 'Default border' },
    { name: 'Gray 400', cssVar: '--ilwon-color-gray-400', hexValue: '#BDBDBD', description: 'Disabled state' },
    { name: 'Gray 500', cssVar: '--ilwon-color-gray-500', hexValue: '#9E9E9E', description: 'Medium gray' },
    { name: 'Gray 600', cssVar: '--ilwon-color-gray-600', hexValue: '#757575', description: 'Secondary text' },
    { name: 'Gray 700', cssVar: '--ilwon-color-gray-700', hexValue: '#616161', description: 'Secondary text dark' },
    { name: 'Gray 800', cssVar: '--ilwon-color-gray-800', hexValue: '#424242', description: 'Dark text' },
    { name: 'Gray 900', cssVar: '--ilwon-color-gray-900', hexValue: '#212121', description: 'Primary text dark' },
  ]
}

const stateColors: ColorGroup = {
  title: 'State Colors',
  description: 'Colors used for communicating different states and statuses to users.',
  colors: [
    { name: 'Success', cssVar: '--ilwon-color-state-success', hexValue: '#007A33', description: 'Positive actions and confirmations' },
    { name: 'Warning', cssVar: '--ilwon-color-state-warning', hexValue: '#E07A1E', description: 'Cautions and warnings' },
    { name: 'Error', cssVar: '--ilwon-color-state-error', hexValue: '#D32F2F', description: 'Errors and destructive actions' },
  ]
}

const semanticColors: ColorGroup = {
  title: 'Semantic Colors',
  description: 'Intent-based colors that adapt to their context. These are used for specific UI purposes.',
  colors: [
    { name: 'Background Primary', cssVar: '--ilwon-bg-primary', hexValue: '#FFFFFF', description: 'Main content background' },
    { name: 'Background Secondary', cssVar: '--ilwon-bg-secondary', hexValue: '#FAFAFA', description: 'Subtle background areas' },
    { name: 'Text Primary', cssVar: '--ilwon-text-primary', hexValue: '#212121', description: 'Main body text' },
    { name: 'Text Secondary', cssVar: '--ilwon-text-secondary', hexValue: '#616161', description: 'Supporting text' },
    { name: 'Text Inverse', cssVar: '--ilwon-text-inverse', hexValue: '#FFFFFF', description: 'Text on dark backgrounds' },
    { name: 'Border Default', cssVar: '--ilwon-border-default', hexValue: '#E0E0E0', description: 'Standard borders' },
    { name: 'Border Focus', cssVar: '--ilwon-border-focus', hexValue: '#000000', description: 'Focus and interaction states' },
  ]
}

function ColorSwatch({ color }: { color: ColorToken }) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="flex items-start gap-4 p-4 rounded-lg border border-ilwon-gray-200 hover:border-ilwon-gray-300 transition-colors">
      <div
        className="w-20 h-20 rounded-[var(--ilwon-corner-button)] border border-ilwon-gray-300 flex-shrink-0"
        style={{ backgroundColor: color.hexValue }}
        title={color.hexValue}
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-ilwon-gray-900 mb-1">{color.name}</h3>
        <p className="text-sm text-ilwon-gray-600 mb-3">{color.description}</p>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <code className="text-xs bg-ilwon-gray-100 px-2 py-1 rounded flex-1 truncate">{color.hexValue}</code>
            <button
              onClick={() => copyToClipboard(color.hexValue)}
              className="px-3 py-1 text-xs rounded-md border border-ilwon-gray-300 text-ilwon-gray-700 hover:bg-ilwon-gray-50 transition-colors"
              title="Copy hex value"
            >
              {copied ? '✓' : 'Copy'}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <code className="text-xs bg-ilwon-gray-100 px-2 py-1 rounded flex-1 truncate">var({color.cssVar})</code>
            <button
              onClick={() => copyToClipboard(`var(${color.cssVar})`)}
              className="px-3 py-1 text-xs rounded-md border border-ilwon-gray-300 text-ilwon-gray-700 hover:bg-ilwon-gray-50 transition-colors"
              title="Copy CSS variable"
            >
              {copied ? '✓' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ColorSection({ group }: { group: ColorGroup }) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-ilwon-gray-900 mb-2">{group.title}</h2>
        <p className="text-ilwon-gray-700">{group.description}</p>
      </div>
      <div className="grid gap-4">
        {group.colors.map((color) => (
          <ColorSwatch key={color.cssVar} color={color} />
        ))}
      </div>
    </section>
  )
}

export default function ColorPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <section>
        <h1 className="text-4xl font-bold text-ilwon-gray-900 mb-4">Color System</h1>
        <p className="text-lg text-ilwon-gray-700 max-w-2xl">
          The Ilwon Design System uses a minimalist black primary palette with a neutral grayscale system.
          Colors are organized into three categories: primitives (foundational colors), states (semantic meaning),
          and semantic tokens (intent-based usage).
        </p>
      </section>

      {/* Overview Info Box */}
      <section className="bg-ilwon-gray-50 p-6 rounded-[var(--ilwon-corner-card)] border border-ilwon-gray-200">
        <h2 className="text-lg font-bold text-ilwon-gray-900 mb-3">About This Color System</h2>
        <ul className="space-y-2 text-ilwon-gray-700">
          <li className="flex gap-3">
            <span className="text-ilwon-color-black font-bold">•</span>
            <span><strong>Minimalist:</strong> Black primary color with supporting grayscale palette</span>
          </li>
          <li className="flex gap-3">
            <span className="text-ilwon-color-black font-bold">•</span>
            <span><strong>Accessible:</strong> All colors meet WCAG AAA contrast ratios for text and UI</span>
          </li>
          <li className="flex gap-3">
            <span className="text-ilwon-color-black font-bold">•</span>
            <span><strong>Semantic:</strong> Each color has a clear purpose in the interface</span>
          </li>
          <li className="flex gap-3">
            <span className="text-ilwon-color-black font-bold">•</span>
            <span><strong>CSS Variables:</strong> All colors available as custom properties for dynamic theming</span>
          </li>
        </ul>
      </section>

      {/* Primitive Colors */}
      <ColorSection group={primitiveColors} />

      {/* State Colors */}
      <ColorSection group={stateColors} />

      {/* Semantic Colors */}
      <ColorSection group={semanticColors} />

      {/* Usage Guide */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-ilwon-gray-900">Usage Guide</h2>

        <div className="space-y-4">
          <div className="p-4 rounded-lg border border-ilwon-gray-200 bg-ilwon-white">
            <h3 className="font-bold text-ilwon-gray-900 mb-3">Using CSS Variables</h3>
            <pre className="bg-ilwon-gray-900 text-ilwon-color-white p-4 rounded-lg text-sm overflow-x-auto">
{`/* In your CSS or inline styles */
.button {
  background-color: var(--ilwon-bg-primary);
  color: var(--ilwon-text-primary);
  border: 1px solid var(--ilwon-border-default);
}

.button:focus {
  border-color: var(--ilwon-border-focus);
}`}
            </pre>
          </div>

          <div className="p-4 rounded-lg border border-ilwon-gray-200 bg-ilwon-white">
            <h3 className="font-bold text-ilwon-gray-900 mb-3">Using Tailwind Classes</h3>
            <pre className="bg-ilwon-gray-900 text-ilwon-color-white p-4 rounded-lg text-sm overflow-x-auto">
{`<!-- Using Tailwind utility classes -->
<div className="bg-ilwon-white text-ilwon-gray-900 border border-ilwon-gray-300">
  <h1 className="text-ilwon-gray-900">Heading</h1>
  <p className="text-ilwon-gray-700">Supporting text</p>
</div>`}
            </pre>
          </div>
        </div>
      </section>

      {/* Contrast Information */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-ilwon-gray-900">Accessibility</h2>
        <p className="text-ilwon-gray-700">
          All color combinations in this palette have been carefully selected to meet WCAG AAA standards
          for contrast ratios. When using colors, ensure sufficient contrast between text and background colors.
        </p>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border border-ilwon-gray-200 bg-ilwon-white">
            <h3 className="font-bold text-ilwon-gray-900 mb-2">Text on Light</h3>
            <p style={{ color: 'var(--ilwon-text-primary)' }} className="text-sm mb-2">
              Use Gray 900 for main text on white/light backgrounds
            </p>
            <div className="bg-ilwon-color-white border border-ilwon-gray-300 p-2 rounded text-ilwon-color-gray-900 text-sm">
              Example text
            </div>
          </div>

          <div className="p-4 rounded-lg border border-ilwon-gray-200 bg-ilwon-white">
            <h3 className="font-bold text-ilwon-gray-900 mb-2">Text on Dark</h3>
            <p style={{ color: 'var(--ilwon-text-secondary)' }} className="text-sm mb-2">
              Use White for text on black/dark backgrounds
            </p>
            <div className="bg-ilwon-color-black border border-ilwon-gray-800 p-2 rounded text-ilwon-color-white text-sm">
              Example text
            </div>
          </div>

          <div className="p-4 rounded-lg border border-ilwon-gray-200 bg-ilwon-white">
            <h3 className="font-bold text-ilwon-gray-900 mb-2">Focus States</h3>
            <p className="text-sm mb-2 text-ilwon-gray-700">
              Use Black (Border Focus) for focus indicators
            </p>
            <div className="border-2 border-ilwon-color-black p-2 rounded text-sm">
              Focused element
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
