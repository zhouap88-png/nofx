import { Zap } from 'lucide-react'
import { t, Language } from '../../i18n/translations'

interface FooterSectionProps {
  language: Language
}

export default function FooterSection({ language }: FooterSectionProps) {
  const links = {
    resources: [
      {
        name: language === 'zh' ? '文档' : 'Documentation',
        href: '#',
      },
      { name: language === 'zh' ? '帮助中心' : 'Help Center', href: '/faq' },
      { name: language === 'zh' ? '联系我们' : 'Contact Us', href: '#' },
    ],
    supporters: [
      { name: 'Binance', href: 'https://www.binance.com/join?ref=NOFXENG' },
      { name: 'Bybit', href: 'https://partner.bybit.com/b/83856' },
      { name: 'OKX', href: 'https://www.okx.com/join/1865360' },
      { name: 'Bitget', href: 'https://www.bitget.com/referral/register?from=referral&clacCode=c8a43172' },
      { name: 'Gate.io', href: 'https://www.gatenode.xyz/share/VQBGUAxY' },
      { name: 'KuCoin', href: 'https://www.kucoin.com/r/broker/CXEV7XKK' },
      { name: 'Hyperliquid', href: 'https://app.hyperliquid.xyz/join/AITRADING' },
    ],
  }

  return (
    <footer style={{ background: '#03050C', borderTop: '1px solid rgba(114, 137, 218, 0.1)' }}>
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-8 md:mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A855F7] via-[#3B82F6] to-[#EC489A] flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#A855F7] via-[#3B82F6] to-[#EC489A] bg-clip-text text-transparent">
                NOFX AI
              </span>
            </div>
            <p className="text-sm mb-6" style={{ color: '#6B7DB3' }}>
              {t('futureStandardAI', language)}
            </p>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: '#F0F3FC' }}>
              {t('resources', language)}
            </h4>
            <ul className="space-y-3">
              {links.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors hover:text-[#A855F7]"
                    style={{ color: '#6B7DB3' }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Supporters */}
          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: '#F0F3FC' }}>
              {t('supporters', language)}
            </h4>
            <div className="flex flex-wrap gap-2">
              {links.supporters.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs border border-[rgba(114,137,218,0.2)] bg-[rgba(18,22,40,0.5)] rounded-xl px-3 py-1.5 transition-all hover:border-[#A855F7]/50 hover:text-[#A855F7] hover:bg-[#A855F7]/10 hover:shadow-[0_0_10px_rgba(168,85,247,0.2)]"
                  style={{ color: '#A0B3E0' }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          className="pt-6 text-center text-xs"
          style={{ color: '#6B7DB3', borderTop: '1px solid rgba(114, 137, 218, 0.1)' }}
        >
          <p className="mb-2">{t('footerTitle', language)}</p>
          <p style={{ color: '#4A5578' }}>{t('footerWarning', language)}</p>
        </div>
      </div>
    </footer>
  )
}
