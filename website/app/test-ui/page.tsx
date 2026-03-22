'use client'

// TEST PAGE - No API calls, no Clerk, just pure UI
// Access at: http://localhost:3003/test-ui

export default function TestUI() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">✅ UI Test Page</h1>
        <p className="text-xl text-white/70 mb-8">
          This page has NO API calls and NO Clerk authentication - just pure React UI
        </p>

        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">🎯 If you can see this:</h2>
          <ul className="space-y-2 text-white/80">
            <li>✅ Next.js is working correctly</li>
            <li>✅ CSS/Tailwind is loading properly</li>
            <li>✅ The issue is with Clerk OR API calls</li>
            <li>✅ Check browser console for errors</li>
          </ul>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6">
            <h3 className="text-lg font-bold mb-2">Backend Status</h3>
            <p className="text-sm text-white/70">All 7 microservices are running on ports 8000-8006</p>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6">
            <h3 className="text-lg font-bold mb-2">Frontend Port</h3>
            <p className="text-sm text-white/70">Running on http://localhost:3003</p>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-6">
            <h3 className="text-lg font-bold mb-2">Next Steps</h3>
            <p className="text-sm text-white/70">Check /test-ui-clerk to test authentication</p>
          </div>
        </div>

        <div className="flex gap-4">
          <a href="/test-ui-clerk" className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl transition-all">
            Test Clerk Auth →
          </a>
          <a href="/" className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-xl transition-all">
            Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}
