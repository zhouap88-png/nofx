import React, { useState, useEffect } from 'react'
import { Eye, EyeOff, Zap } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '../../contexts/AuthContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../i18n/translations'
import { DeepVoidBackground } from '../common/DeepVoidBackground'

export function LoginPage() {
  const { language } = useLanguage()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [expiredToastId, setExpiredToastId] = useState<string | number | null>(null)

  useEffect(() => {
    if (sessionStorage.getItem('from401') === 'true') {
      const id = toast.warning(t('sessionExpired', language), { duration: Infinity })
      setExpiredToastId(id)
      sessionStorage.removeItem('from401')
    }
  }, [language])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await login(email, password)
    setLoading(false)
    if (result.success) {
      if (expiredToastId) toast.dismiss(expiredToastId)
    } else {
      const msg = result.message || t('loginFailed', language)
      setError(msg)
      toast.error(msg)
    }
  }

  return (
    <DeepVoidBackground disableAnimation>
      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-sm">

          {/* Logo + Title */}
          <div className="text-center mb-10">
            <div className="flex justify-center mb-5">
              <div className="relative">
                <div className="absolute -inset-3 bg-[#A855F7]/20 rounded-full blur-2xl" />
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#A855F7] via-[#3B82F6] to-[#EC489A] flex items-center justify-center relative z-10">
                  <Zap className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white mb-1.5">Welcome back</h1>
            <p className="text-[#6B7DB3] text-sm">Sign in to your account</p>
          </div>

          {/* Card */}
          <div className="bg-[rgba(18,22,40,0.7)] backdrop-blur-xl border border-[rgba(114,137,218,0.2)] rounded-[28px] p-8 shadow-2xl">
            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label className="block text-xs font-medium text-[#A0B3E0] mb-2">
                  {t('email', language)}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[rgba(10,12,26,0.6)] border border-[rgba(114,137,218,0.2)] rounded-xl px-4 py-3 text-sm text-white placeholder-[#4A5578] focus:outline-none focus:border-[#A855F7]/60 focus:ring-1 focus:ring-[#A855F7]/30 transition-all"
                  placeholder="you@example.com"
                  required
                  autoFocus
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-medium text-[#A0B3E0]">
                    {t('password', language)}
                  </label>
                  <button
                    type="button"
                    onClick={() => window.location.href = '/reset-password'}
                    className="text-xs text-[#6B7DB3] hover:text-[#A855F7] transition-colors"
                  >
                    {t('forgotPassword', language)}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[rgba(10,12,26,0.6)] border border-[rgba(114,137,218,0.2)] rounded-xl px-4 py-3 pr-11 text-sm text-white placeholder-[#4A5578] focus:outline-none focus:border-[#A855F7]/60 focus:ring-1 focus:ring-[#A855F7]/30 transition-all"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B7DB3] hover:text-[#A0B3E0] transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <p className="text-xs text-[#F7685B] bg-[#F7685B]/10 border border-[#F7685B]/20 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#A855F7] to-[#EC489A] hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] active:scale-[0.98] text-white font-semibold py-3 rounded-xl text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              >
                {loading ? t('loggingIn', language) || 'Signing in...' : t('signIn', language) || 'Sign In'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </DeepVoidBackground>
  )
}
