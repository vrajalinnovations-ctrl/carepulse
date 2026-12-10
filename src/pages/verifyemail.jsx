import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MailCheck, RotateCcw } from 'lucide-react'
import AuthLayout from '../components/layout/authlayout'
import { toast } from '../context/toast-context'

export const VerifyEmail = () => {
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isResending, setIsResending] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!code.trim() || code.length < 4) {
      toast.error('Please enter the verification code sent to your email.')
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast.success('Email verified successfully! Welcome to CarePulse.')
      navigate('/')
    }, 600)
  }

  const handleResend = () => {
    setIsResending(true)
    setTimeout(() => {
      setIsResending(false)
      toast.info('A new verification code has been dispatched to your email.')
    }, 800)
  }

  return (
    <AuthLayout backTo="/login" backLabel="Back to Sign In">
          <div className="mb-6 text-center">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <MailCheck size={26} />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Verify your email
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 mt-1">
              Please enter the 6-digit verification code sent to your registered clinical email address.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5 text-center">
              <input
                type="text"
                maxLength={6}
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/[^0-9a-zA-Z]/g, ''))}
                placeholder="0 0 0 0 0 0"
                className="w-full text-center tracking-widest text-lg sm:text-xl font-bold font-mono py-3 rounded-xl bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-900 dark:text-white placeholder-slate-300 dark:placeholder-zinc-600 focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-xs transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-10 mt-2 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs sm:text-sm font-semibold transition-all shadow-md shadow-primary/25 cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <span>Verifying code...</span>
              ) : (
                <span>Verify & Continue</span>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
            <span>Didn't receive the email?</span>
            <button
              type="button"
              onClick={handleResend}
              disabled={isResending}
              className="font-semibold text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1 cursor-pointer disabled:opacity-60"
            >
              <RotateCcw size={12} className={isResending ? 'animate-spin' : ''} />
              <span>{isResending ? 'Resending...' : 'Resend Code'}</span>
            </button>
          </div>
    </AuthLayout>
  )
}

export default VerifyEmail