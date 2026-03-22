'use client'

import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
  useUser
} from '@clerk/nextjs'
import { Button } from '@/components/ui/button'
import { debug } from '@/lib/debug'
import { useEffect } from 'react'

// Test Clerk authentication in isolation
// Access at: http://localhost:3003/test-ui-clerk

export default function TestUIClerk() {
  const { isLoaded, isSignedIn, user } = useUser()

  useEffect(() => {
    debug.log('TestClerk', 'Component mounted')
    
    if (isLoaded) {
      debug.log('TestClerk', `Clerk loaded - Signed in: ${isSignedIn}`)
      if (user) {
        debug.log('TestClerk', 'User data:', {
          id: user.id,
          email: user.primaryEmailAddress?.emailAddress,
          firstName: user.firstName,
        })
      }
    } else {
      debug.log('TestClerk', 'Clerk still loading...')
    }
  }, [isLoaded, isSignedIn, user])

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">🔐 Clerk Auth Test</h1>
        <p className="text-xl text-white/70 mb-8">
          Testing Clerk authentication without any API calls
        </p>

        {/* Loading State */}
        {!isLoaded && (
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-lg">Loading Clerk...</p>
            <p className="text-sm text-white/60 mt-2">This should take less than 2 seconds</p>
          </div>
        )}

        {/* Signed Out State */}
        <SignedOut>
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">You're not signed in</h2>
            <p className="text-white/70 mb-6">
              Test Clerk authentication by signing in with your account
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <SignInButton>
                <Button 
                  className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-3 rounded-xl"
                >
                  Sign In
                </Button>
              </SignInButton>
              
              <SignUpButton>
                <Button 
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 font-bold px-8 py-3 rounded-xl"
                >
                  Create Account
                </Button>
              </SignUpButton>
            </div>

            <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
              <h3 className="font-bold mb-2">ℹ️ Test Credentials</h3>
              <p className="text-sm text-white/70">
                Use your Clerk test account or create a new one. This page only tests authentication - no data is saved.
              </p>
            </div>
          </div>
        </SignedOut>

        {/* Signed In State */}
        <SignedIn>
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">✅ Authentication Successful!</h2>
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <UserButton afterSignOutUrl="/test-ui-clerk" />
                <div>
                  <p className="font-bold">{user?.firstName || 'User'}</p>
                  <p className="text-sm text-white/60">{user?.primaryEmailAddress?.emailAddress}</p>
                </div>
              </div>
              
              <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-xl px-4 py-2">
                <span className="text-emerald-400 font-bold">✓ Active</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white/5 rounded-xl p-4">
                <h3 className="font-bold mb-2">User ID</h3>
                <p className="text-sm text-white/70 font-mono">{user?.id}</p>
              </div>
              
              <div className="bg-white/5 rounded-xl p-4">
                <h3 className="font-bold mb-2">Email Verified</h3>
                <p className="text-sm">
                  {user?.primaryEmailAddress?.verification?.status === 'verified' ? (
                    <span className="text-emerald-400">✓ Yes</span>
                  ) : (
                    <span className="text-yellow-400">⚠ Pending</span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="/dashboard">
                <Button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl">
                  Go to Dashboard →
                </Button>
              </a>
              
              <a href="/test-ui">
                <Button variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 font-bold px-6 py-3 rounded-xl">
                  Back to UI Test
                </Button>
              </a>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
              <h3 className="font-bold mb-2">🎯 Status</h3>
              <p className="text-sm text-white/70">Clerk is working perfectly</p>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
              <h3 className="font-bold mb-2">🔧 Next</h3>
              <p className="text-sm text-white/70">Test the homepage now</p>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
              <h3 className="font-bold mb-2">✅ Ready</h3>
              <p className="text-sm text-white/70">Full app is accessible</p>
            </div>
          </div>
        </SignedIn>

        {/* Debug Info */}
        <div className="mt-8 p-4 bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl">
          <h3 className="font-bold mb-2 text-sm uppercase tracking-wider text-white/60">Debug Information</h3>
          <pre className="text-xs text-white/70 overflow-auto max-h-40">
{JSON.stringify({
  isLoaded,
  isSignedIn,
  userId: user?.id,
  email: user?.primaryEmailAddress?.emailAddress,
  firstName: user?.firstName,
  lastName: user?.lastName,
  createdAt: user?.createdAt,
}, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  )
}
