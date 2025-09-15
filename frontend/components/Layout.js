export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-primary-100/70">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary-500 text-white grid place-items-center font-bold shadow-sm">C</div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">Contact Manager</h1>
              <p className="text-xs text-gray-500">Lavender & Peach Edition</p>
            </div>
          </div>
          <a href="https://nextjs.org" target="_blank" rel="noreferrer" className="text-sm text-primary-600 hover:text-primary-700">
            Built with Next.js
          </a>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      <footer className="border-t border-primary-100/70">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Contact Manager • Crafted in lavender & peach 💜🍑
        </div>
      </footer>
    </div>
  )
}
