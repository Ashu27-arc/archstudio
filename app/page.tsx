import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            ARCH<span className="text-zinc-400">STUDIO</span>
          </h1>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition">
              About
            </Link>
            <Link href="#projects" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition">
              Projects
            </Link>
            <Link href="#services" className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition">
              Services
            </Link>
            <Link href="/contact" className="text-sm bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-6 py-2 rounded-full hover:bg-zinc-700 dark:hover:bg-zinc-200 transition">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-6xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
                Designing
                <br />
                <span className="text-zinc-400">Spaces That</span>
                <br />
                Inspire
              </h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-lg">
                We create architectural masterpieces that blend innovation, sustainability, and timeless design to transform your vision into reality.
              </p>
              <div className="flex gap-4">
                <Link href="#projects" className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-8 py-3 rounded-full hover:bg-zinc-700 dark:hover:bg-zinc-200 transition font-medium">
                  View Projects
                </Link>
                <Link href="/contact" className="border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white px-8 py-3 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition font-medium">
                  Get Started
                </Link>
              </div>
            </div>
            <div className="relative h-[500px] bg-zinc-100 dark:bg-zinc-900 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
                <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <h3 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">250+</h3>
              <p className="text-zinc-600 dark:text-zinc-400">Projects Completed</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">15+</h3>
              <p className="text-zinc-600 dark:text-zinc-400">Years Experience</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">50+</h3>
              <p className="text-zinc-600 dark:text-zinc-400">Team Members</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">98%</h3>
              <p className="text-zinc-600 dark:text-zinc-400">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-12">Featured Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative h-80 bg-zinc-100 dark:bg-zinc-900 rounded-2xl overflow-hidden mb-4">
                  <div className="absolute inset-0 flex items-center justify-center text-zinc-400 group-hover:scale-105 transition-transform duration-300">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">Modern Villa Design</h3>
                <p className="text-zinc-600 dark:text-zinc-400">Residential • 2024</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl">
              <div className="w-12 h-12 bg-zinc-900 dark:bg-white rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white dark:text-zinc-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">Architectural Design</h3>
              <p className="text-zinc-600 dark:text-zinc-400">Complete architectural planning and design services for residential and commercial projects.</p>
            </div>
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl">
              <div className="w-12 h-12 bg-zinc-900 dark:bg-white rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white dark:text-zinc-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">Interior Design</h3>
              <p className="text-zinc-600 dark:text-zinc-400">Innovative interior solutions that maximize space and enhance functionality.</p>
            </div>
            <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl">
              <div className="w-12 h-12 bg-zinc-900 dark:bg-white rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white dark:text-zinc-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">3D Visualization</h3>
              <p className="text-zinc-600 dark:text-zinc-400">Photorealistic 3D renders to bring your architectural vision to life.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-zinc-600 dark:text-zinc-400">© 2024 ArchStudio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
