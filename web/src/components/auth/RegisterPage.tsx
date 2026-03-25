import React, { useEffect, useState } from 'react'
import { Eye, EyeOff, Zap } from 'lucide-react'
import PasswordChecklist from 'react-password-checklist'
import { toast } from 'sonner'
import { useAuth } from '../../contexts/AuthContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../i18n/translations'
import { getSystemConfig } from '../../lib/config'
import { DeepVoidBackground } from '../common/DeepVoidBackground'
import { RegistrationDisabled } from './RegistrationDisabled'
import { WhitelistFullPage } from '../common/WhitelistFullPage'

export function RegisterPage() {
  const { language } = useLanguage()
  const { register } = useAuth()
  const [view, setView] = useState<'register' | 'whitelist-full'>('register')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [betaCode, setBetaCode] = useState('')
  const [betaMode, setBetaMode] = useState(false)
  const [registrationEnabled, setRegistrationEnabled] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [passwordValid, setPasswordValid] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  useEffect(() => {
    getSystemConfig()
      .then((config) => {
        setBetaMode(config.beta_mode || false)
        setRegistrationEnabled(config.initialized === false)
      })
      .catch((err) => {
        console.error('Failed to fetch system config:', err)
      })
  }, [])

  if (!registrationEnabled) {
    return <RegistrationDisabled />
  }

  if (view === 'whitelist-full') {
    return <WhitelistFullPage onBack={() => setView('register')} />
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!passwordValid) {
      setError(t('passwordNotMeetRequirements', language))
      return
    }

    if (betaMode && !betaCode.trim()) {
      setError('Beta mode requires an access code')
      return
    }

    setLoading(true)
    try {
      const result = await register(email, password, betaCode.trim() || undefined)

      const isWhitelistError = (msg: string) => {
        const lowerMsg = msg.toLowerCase()
        return (
          lowerMsg.includes('whitelist') ||
          lowerMsg.includes('capacity') ||
          lowerMsg.includes('limit') ||
          lowerMsg.includes('permission denied') ||
          lowerMsg.includes('not on whitelist')
        )
      }

      if (!result.success) {
        const msg = result.message || t('registrationFailed', language)
        if (isWhitelistError(msg)) {
          setView('whitelist-full')
          return
        }
        setError(msg)
        toast.error(msg)
      }
    } catch (e) {
      console.error('Registration error:', e)
      const errorMsg = e instanceof Error ? e.message : 'Registration failed due to server error'
      const lowerMsg = errorMsg.toLowerCase()
      if (
        lowerMsg.includes('whitelist') ||
        lowerMsg.includes('capacity') ||
        lowerMsg.includes('limit') ||
        lowerMsg.includes('permission denied') ||
        lowerMsg.includes('not on whitelist')
      ) {
        setView('whitelist-full')
        return
      }
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DeepVoidBackground className="min-h-screen flex items-center justify-center py-12" disableAnimation>
      <div className="w-full max-w-lg relative z-10 px-6">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => (window.location.href = '/')}
            className="flex items-center gap-2 text-[#6B7DB3] hover:text-white transition-colors group px-3 py-1.5 rounded-xl border border-transparent hover:border-[rgba(114,137,218,0.2)] bg-[rgba(18,22,40,0.5)] backdrop-blur-sm"
          >
            <div className="w-2 h-2 rounded-full bg-[#F7685B] group-hover:animate-pulse"></div>
            <span className="text-xs font-medium uppercase tracking-widest">&lt; Back</span>
          </button>
        </div>

        <div className="mb-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute -inset-2 bg-[#A855F7]/20 rounded-full blur-xl animate-pulse"></div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#A855F7] via-[#3B82F6] to-[#EC489A] flex items-center justify-center relative z-10">
                <Zap className="w-9 h-9 text-white" />
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tighter text-white uppercase mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] to-[#EC489A]">Create</span> Account
          </h1>
          <p className="text-[#6B7DB3] text-xs tracking-wider uppercase">
            Start your AI trading journey
          </p>
        </div>

        <div className="bg-[rgba(18,22,40,0.7)] backdrop-blur-xl border border-[rgba(114,137,218,0.2)] rounded-[28px] overflow-hidden shadow-2xl relative group">
          <div className="absolute inset-0 bg-[rgba(18,22,40,0.3)] opacity-0 group-hover:opacity-100 transition duration-700 pointer-events-none"></div>

          <div className="flex items-center justify-between px-4 py-2 bg-[rgba(10,12,26,0.6)] border-b border-[rgba(114,137,218,0.15)]">
            <div className="flex gap-1.5">
              <div
                className="w-2.5 h-2.5 rounded-full bg-[#F7685B]/50 hover:bg-[#F7685B] cursor-pointer transition-colors"
                onClick={() => (window.location.href = '/')}
                title="Close"
              ></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#F0B90B]/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]/50"></div>
            </div>
            <div className="text-[10px] text-[#6B7DB3] flex items-center gap-1">
              <span className="text-[#10B981]">$</span> register
            </div>
          </div>

          <div className="p-6 md:p-8 relative">
            <div className="mb-6 text-xs space-y-1 text-[#6B7DB3] border-b border-[rgba(114,137,218,0.1)] pb-4">
              <div className="flex gap-2">
                <span className="text-[#10B981]">$</span>
                <span>System Check: <span className="text-[#10B981]">READY</span></span>
              </div>
              <div className="flex gap-2">
                <span className="text-[#10B981]">$</span>
                <span>Mode: {betaMode ? 'CLOSED_BETA' : 'PUBLIC'}</span>
              </div>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#A0B3E0] mb-1.5 ml-1 font-medium">{t('email', language)}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[rgba(10,12,26,0.6)] border border-[rgba(114,137,218,0.2)] rounded-xl px-4 py-3 text-sm focus:border-[#A855F7]/60 focus:ring-1 focus:ring-[#A855F7]/30 outline-none transition-all placeholder-[#4A5578] text-white"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A0B3E0] mb-1.5 ml-1 font-medium">{t('password', language)}</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[rgba(10,12,26,0.6)] border border-[rgba(114,137,218,0.2)] rounded-xl px-4 py-3 text-sm focus:border-[#A855F7]/60 focus:ring-1 focus:ring-[#A855F7]/30 outline-none transition-all placeholder-[#4A5578] text-white pr-10"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7DB3] hover:text-[#A0B3E0] transition-colors"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A0B3E0] mb-1.5 ml-1 font-medium">{t('confirmPassword', language)}</label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-[rgba(10,12,26,0.6)] border border-[rgba(114,137,218,0.2)] rounded-xl px-4 py-3 text-sm focus:border-[#A855F7]/60 focus:ring-1 focus:ring-[#A855F7]/30 outline-none transition-all placeholder-[#4A5578] text-white pr-10"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7DB3] hover:text-[#A0B3E0] transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-[rgba(10,12,26,0.5)] p-3 rounded-xl border border-[rgba(114,137,218,0.15)]">
                <div className="text-[10px] uppercase tracking-wider text-[#6B7DB3] mb-2 font-medium flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#A855F7]"></div>
                  Password Requirements
                </div>
                <div className="text-xs text-[#A0B3E0]">
                  <PasswordChecklist
                    rules={['minLength', 'capital', 'lowercase', 'number', 'specialChar', 'match']}
                    minLength={8}
                    value={password}
                    valueAgain={confirmPassword}
                    messages={{
                      minLength: t('passwordRuleMinLength', language),
                      capital: t('passwordRuleUppercase', language),
                      lowercase: t('passwordRuleLowercase', language),
                      number: t('passwordRuleNumber', language),
                      specialChar: t('passwordRuleSpecial', language),
                      match: t('passwordRuleMatch', language),
                    }}
                    className="grid grid-cols-2 gap-x-4 gap-y-1"
                    onChange={(isValid) => setPasswordValid(isValid)}
                    iconSize={10}
                  />
                </div>
              </div>

              {betaMode && (
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A855F7] mb-1.5 ml-1 font-medium">Priority Access Code</label>
                  <input
                    type="text"
                    value={betaCode}
                    onChange={(e) => setBetaCode(e.target.value.replace(/[^a-z0-9]/gi, '').toLowerCase())}
                    className="w-full bg-[rgba(10,12,26,0.6)] border border-[#A855F7]/30 rounded-xl px-4 py-3 text-sm focus:border-[#A855F7]/60 focus:ring-1 focus:ring-[#A855F7]/30 outline-none transition-all placeholder-[#4A5578] text-white tracking-widest"
                    placeholder="XXXXXX"
                    maxLength={6}
                    required={betaMode}
                  />
                  <p className="text-[10px] text-[#6B7DB3] mt-1 ml-1">* Case sensitive alphanumeric</p>
                </div>
              )}

              {error && (
                <div className="text-xs bg-[#F7685B]/10 border border-[#F7685B]/30 text-[#F7685B] px-3 py-2 rounded-xl">
                  Error: {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || (betaMode && !betaCode.trim()) || !passwordValid}
                className="w-full bg-gradient-to-r from-[#A855F7] to-[#EC489A] text-white font-bold py-3 px-4 rounded-xl text-sm tracking-wide uppercase hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group mt-4"
              >
                {loading ? (
                  <span className="animate-pulse">Creating account...</span>
                ) : (
                  <>
                    <span>Create Account</span>
                    <span className="group-hover:translate-x-1 transition-transform">-&gt;</span>
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="bg-[rgba(10,12,26,0.5)] p-3 flex justify-between items-center text-[10px] text-[#4A5578] border-t border-[rgba(114,137,218,0.1)]">
            <div>Encryption: AES-256</div>
            <div>Secure Registry</div>
          </div>
        </div>

        <div className="text-center mt-8 space-y-4">
          <p className="text-xs text-[#6B7DB3]">
            Already have an account?{' '}
            <button
              onClick={() => (window.location.href = '/login')}
              className="text-[#A855F7] hover:underline hover:text-[#EC489A] transition-colors ml-1"
            >
              Sign In
            </button>
          </p>
          <button
            onClick={() => (window.location.href = '/')}
            className="text-[10px] text-[#4A5578] hover:text-[#F7685B] transition-colors uppercase tracking-widest hover:underline"
          >
            Return Home
          </button>
        </div>
      </div>
    </DeepVoidBackground>
  )
}
