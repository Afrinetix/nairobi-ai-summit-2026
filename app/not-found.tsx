import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 hero-bg">
      <div className="grid-pattern absolute inset-0 opacity-30" />
      <div className="relative">
        <p className="text-[180px] font-black font-display gradient-text opacity-20 leading-none select-none">404</p>
        <div className="-mt-16 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            href="/"
            className="btn-primary inline-flex items-center gap-2"
            style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
