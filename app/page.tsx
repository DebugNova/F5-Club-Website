import Button from '@/components/ui/Button'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <section className="flex min-h-[calc(100vh-200px)] flex-col items-center justify-center text-center">
        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Next.js + Tailwind CSS
          <span className="block text-primary">Template</span>
        </h1>
        
        <p className="mb-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          A clean, production-ready starter template built with Next.js 14,
          TypeScript, and Tailwind CSS. Ready to scale with your project.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Button variant="primary" size="lg">
            Get Started
          </Button>
          <Button variant="secondary" size="lg">
            View Docs
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="mt-24 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          title="🚀 Next.js 14"
          description="Built with the latest Next.js App Router for optimal performance and developer experience."
        />
        <FeatureCard
          title="🎨 Tailwind CSS"
          description="Fully configured with custom colors, dark mode support, and responsive design utilities."
        />
        <FeatureCard
          title="📦 TypeScript"
          description="Type-safe development with absolute imports and proper configuration out of the box."
        />
        <FeatureCard
          title="🌙 Dark Mode"
          description="Built-in dark mode support using Tailwind's class strategy with CSS variables."
        />
        <FeatureCard
          title="♿ Accessible"
          description="Semantic HTML and accessibility best practices built into every component."
        />
        <FeatureCard
          title="🔧 Developer Ready"
          description="ESLint, PostCSS, and absolute imports configured for a smooth developer experience."
        />
      </section>
    </div>
  )
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-muted bg-secondary/50 p-6 transition-colors hover:bg-secondary">
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
