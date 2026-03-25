import { motion } from 'framer-motion'
import { ArrowRight, Shield, Activity, CircuitBoard, Wifi, Globe, Zap, TrendingUp, BarChart3, Bot, Cpu } from 'lucide-react'
import { useState, useEffect } from 'react'
import AgentTerminal from '../brand/AgentTerminal'

export default function TerminalHero() {

    // Real-time price state
    const [prices, setPrices] = useState<Record<string, string>>({
        BTC: '...',
        ETH: '...',
        SOL: '...',
        BNB: '...',
        XRP: '...',
        DOGE: '...',
        ADA: '...',
        AVAX: '...'
    })

    useEffect(() => {
        const fetchPrices = async () => {
            const symbols = ['BTC', 'ETH', 'SOL', 'BNB', 'XRP', 'DOGE', 'ADA', 'AVAX']

            // We use Promise.all to fetch them in parallel for now, or sequentially if rate limited. 
            // Parallel is better for UI responsiveness.
            try {
                const results = await Promise.all(symbols.map(async (sym) => {
                    try {
                        // Use native fetch to bypass global error handlers (toasts) in httpClient
                        const response = await fetch(`/api/klines?symbol=${sym}USDT&interval=1m&limit=1`)
                        if (!response.ok) return null

                        const res = await response.json()
                        // Check for standard API response structure or direct array
                        const klineData = res.data || res

                        if (Array.isArray(klineData) && klineData.length > 0) {
                            const closePrice = parseFloat(klineData[0].close || klineData[0][4]) // Handle object or array format
                            if (isNaN(closePrice)) return null

                            // Format price: < 1 use 4 decimals, > 1 use 2
                            const formatted = closePrice < 1
                                ? closePrice.toFixed(4)
                                : closePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                            return { symbol: sym, price: formatted }
                        }
                    } catch (err) {
                        // Silent failure for background polling
                    }
                    return null
                }))

                const newPrices: Record<string, string> = {}
                results.forEach(r => {
                    if (r) newPrices[r.symbol] = r.price
                })

                setPrices(prev => ({ ...prev, ...newPrices }))

            } catch (e) {
                console.error("Failed to fetch market prices", e)
            }
        }

        // Only fetch once on mount, cache the result
        fetchPrices()
    }, [])

    return (
        <section className="relative w-full min-h-screen text-[#F0F3FC] overflow-hidden flex flex-col pt-20" style={{ background: 'radial-gradient(ellipse at 50% 0%, #0A0C1A, #03050C)' }}>

            {/* BACKGROUND LAYERS */}
            {/* 1. Grid */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-soft-light pointer-events-none"></div>
            <div className="absolute inset-x-0 bottom-0 h-[50vh] bg-[linear-gradient(to_right,#A855F712_1px,transparent_1px),linear-gradient(to_bottom,#A855F712_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none md:hidden" style={{ transform: 'perspective(500px) rotateX(60deg) translateY(100px) scale(2)' }}></div>
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none"></div>

            {/* 2. World Map / Data Viz Background (Abstract) */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                <div className="w-[80vw] h-[80vw] rounded-full border border-[#A855F7]/20 animate-pulse-slow"></div>
                <div className="absolute w-[60vw] h-[60vw] rounded-full border border-dashed border-[#EC489A]/20 animate-[spin_60s_linear_infinite]"></div>
            </div>

            {/* 3. Gradient Spots - Neon Purple/Pink */}
            <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#A855F7]/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#EC489A]/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

            {/* Mobile Bottom Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#03050C] to-transparent z-20 pointer-events-none md:hidden" />

            {/* Mobile Floating HUD */}
            <div className="md:hidden absolute top-24 right-4 z-0 opacity-30 pointer-events-none">
                <div className="w-20 h-20 border border-dashed border-[#A855F7]/30 rounded-full animate-spin-slow flex items-center justify-center">
                    <div className="w-12 h-12 border border-[#EC489A]/30 rounded-full"></div>
                </div>
            </div>

            {/* CONTENT GRID */}
            <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 max-w-[1800px] mx-auto w-full px-6 h-full pb-20 pt-10 pointer-events-none">

                {/* LEFT COLUMN: TELEMETRY & STATUS */}
                <div className="hidden lg:flex col-span-3 flex-col justify-between h-full border-r border-white/5 pr-8 py-10 pointer-events-auto">

                    {/* Top: System Health */}
                    <div className="space-y-6">
                        <div className="p-4 rounded-2xl bg-[rgba(18,22,40,0.7)] backdrop-blur-xl border border-[rgba(114,137,218,0.3)]">
                            <h3 className="text-xs font-mono text-[#A855F7] mb-4 flex items-center gap-2">
                                <Activity className="w-3 h-3" /> SYSTEM_DIAGNOSTICS
                            </h3>
                            <div className="space-y-3 font-mono text-[10px] text-[#A0B3E0]">
                                <div className="flex justify-between items-center">
                                    <span>KERNEL_LATENCY</span>
                                    <span className="text-[#3B82F6]">12ms</span>
                                </div>
                                <div className="w-full h-1 bg-[#1a1f35] rounded-full overflow-hidden">
                                    <div className="w-[90%] h-full bg-gradient-to-r from-[#A855F7] to-[#3B82F6]"></div>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span>MEMORY_INTEGRITY</span>
                                    <span className="text-[#10B981]">100%</span>
                                </div>
                                <div className="w-full h-1 bg-[#1a1f35] rounded-full overflow-hidden">
                                    <div className="w-full h-full bg-[#10B981]"></div>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span>UPTIME</span>
                                    <span className="text-white">99.999%</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border border-[rgba(168,85,247,0.2)] rounded-2xl bg-[rgba(18,22,40,0.5)]">
                            <div className="flex items-center gap-3 text-[#6B7DB3] mb-2">
                                <Shield className="w-4 h-4" />
                                <span className="text-[10px] font-mono tracking-widest">SECURITY PROTOCOLS</span>
                            </div>
                            <div className="flex gap-1">
                                <div className="h-1 flex-1 bg-[#A855F7]"></div>
                                <div className="h-1 flex-1 bg-[#A855F7]"></div>
                                <div className="h-1 flex-1 bg-[#EC489A]"></div>
                                <div className="h-1 flex-1 bg-[#1a1f35]"></div>
                            </div>
                            <div className="mt-2 text-right text-[10px] text-[#A855F7]/80 font-mono">LEVEL 3 ACTIVE</div>
                        </div>
                    </div>

                    {/* Bottom: Network Log */}
                    <div className="font-mono text-[10px] text-zinc-600 space-y-1 opacity-70">
                        <div>&gt; CONNECTING TO MAINNET... OK</div>
                        <div>&gt; SYNCING NODES (424/424)... OK</div>
                        <div>&gt; LOADING ASSETS... DONE</div>
                        <div className="animate-pulse">&gt; AWAITING USER INPUT_</div>
                    </div>
                </div>

                {/* CENTER COLUMN: MAIN ACTION */}
                <div className="col-span-1 lg:col-span-6 flex flex-col items-center justify-center text-center relative z-20 pointer-events-auto">

                    {/* Project Identity Chip */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#A855F7]/30 bg-[#A855F7]/10 backdrop-blur-md"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
                        </span>
                        <span className="text-xs font-medium text-[#A855F7] tracking-widest">NOFX AI TRADING SYSTEM</span>
                    </motion.div>

                    {/* Main Title - Massive & Impactful */}
                    <div className="relative z-20 mix-blend-hard-light md:mix-blend-normal">
                        <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] md:leading-[0.8] mb-6 select-none bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-[#6B7DB3] drop-shadow-2xl">
                            AGENTIC<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#3B82F6] to-[#EC489A] animate-shimmer bg-[length:200%_auto] tracking-tight filter drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">TRADING</span>
                        </h1>

                        <p className="max-w-xl text-[#A0B3E0] md:text-[#6B7DB3] text-lg mb-6 font-light leading-relaxed drop-shadow-md">
                            Next-Gen AI Trading System.
                            Deploy autonomous high-frequency trading agents powered by advanced LLMs.
                        </p>
                    </div>

                    {/* Market Access Strip - Prominent Display */}
                    <div className="flex flex-col gap-4 mb-14">
                        <div className="text-[#A855F7]/80 font-medium text-xs tracking-[0.3em] uppercase flex items-center gap-2 ml-1">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
                            </span>
                            Live Data Feeds Active
                        </div>
                        <div className="flex flex-wrap gap-4">
                            {['CRYPTO', 'US STOCKS', 'FOREX', 'METALS'].map((market) => (
                                <div key={market} className="relative group cursor-default">
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#A855F7]/20 to-[#EC489A]/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                                    <div className="relative flex items-center gap-3 px-6 py-3 rounded-2xl bg-[rgba(18,22,40,0.7)] border border-[rgba(114,137,218,0.3)] hover:border-[#A855F7]/50 transition-all duration-300 backdrop-blur-xl">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse"></div>
                                        <span className="text-lg md:text-xl font-bold text-white tracking-wider group-hover:text-[#A855F7] transition-colors">{market}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Command Line Input Simulation */}
                    <div className="w-full max-w-lg h-12 bg-[rgba(18,22,40,0.7)] border border-[rgba(114,137,218,0.3)] rounded-xl flex items-center px-4 mb-10 font-mono text-sm shadow-2xl backdrop-blur-xl group hover:border-[#A855F7]/50 transition-colors cursor-text" onClick={() => document.getElementById('market-scanner')?.scrollIntoView({ behavior: 'smooth' })}>
                        <span className="text-[#10B981] mr-2">$</span>
                        <span className="text-[#A855F7] mr-2">nofx</span>
                        <span className="text-[#6B7DB3]">deploy agent --strategy=hft</span>
                        <span className="w-2 h-4 bg-[#EC489A] ml-1 animate-pulse"></span>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                        <button
                            onClick={() => document.getElementById('market-scanner')?.scrollIntoView({ behavior: 'smooth' })}
                            className="group relative overflow-hidden bg-gradient-to-r from-[#A855F7] to-[#EC489A] text-white px-8 py-4 font-bold tracking-wider hover:scale-105 transition-transform duration-200 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.3)]"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                INITIALIZE PROTOCOL <ArrowRight className="w-4 h-4" />
                            </span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>
                    </div>

                    {/* Platform Stats Row */}
                    <PlatformStats />

                </div>
            </div>

            {/* RIGHT COLUMN: Agent Terminal - Desktop Only */}
            <div className="absolute top-0 right-0 h-full w-[50vw] hidden lg:flex flex-col items-end justify-end pr-8 pb-20 z-10">
                {/* Subtle gradient orb */}
                <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-[#A855F7]/10 via-[#EC489A]/5 to-transparent blur-[100px] pointer-events-none"></div>

                {/* Subtle grid fade */}
                <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
                        backgroundSize: '40px 40px',
                        maskImage: 'radial-gradient(ellipse 80% 80% at 70% 50%, black 20%, transparent 70%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 70% 50%, black 20%, transparent 70%)'
                    }}
                ></div>

                {/* Agent Terminal Panel */}
                <div className="relative z-20 pointer-events-auto">
                    <AgentTerminal />
                </div>
            </div>

            {/* FLOATING TICKER FOOTER */}
            <div className="absolute bottom-0 w-full bg-[rgba(10,12,26,0.9)] border-t border-[rgba(114,137,218,0.2)] backdrop-blur-xl z-30 overflow-hidden py-2 flex items-center">
                <div className="flex animate-marquee whitespace-nowrap gap-12 text-xs text-[#6B7DB3] px-4">
                    <span className="flex items-center gap-2"><Globe className="w-3 h-3 text-[#6B7DB3]" /> GLOBAL MARKET ACCESS</span>
                    <span className="flex items-center gap-2 text-[#A855F7]"><Zap className="w-3 h-3" /> HIGH FREQUENCY ENGINE</span>
                    <span className="flex items-center gap-2"><Wifi className="w-3 h-3 text-[#10B981]" /> LOW LATENCY: 12ms</span>

                    {/* Dynamic Coins */}
                    {Object.entries(prices).map(([symbol, price]) => (
                        <span key={symbol} className="flex items-center gap-2">
                            {symbol.toUpperCase()}/USDT <span className="text-[#10B981]">${price}</span>
                        </span>
                    ))}

                    <span className="flex items-center gap-2"><CircuitBoard className="w-3 h-3 text-[#EC489A]" /> AI MODEL: Claude Opus 4.6</span>

                    {/* Duplicate sequence for seamless loop effect (basic set) */}
                    {Object.entries(prices).map(([symbol, price]) => (
                        <span key={`${symbol} -dup`} className="flex items-center gap-2 md:hidden">
                            {symbol.toUpperCase()}/USDT <span className="text-[#10B981]">${price}</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* CRT OVERLAY (Global) */}
            <div className="absolute inset-0 crt-overlay pointer-events-none z-50 opacity-40"></div>
        </section >
    )
}

function PlatformStats() {
    const stats = [
        {
            label: 'DAILY TRADES',
            value: '48,291+',
            icon: TrendingUp,
            color: 'text-[#10B981]',
        },
        {
            label: 'ACCURACY',
            value: '87.3%',
            icon: BarChart3,
            color: 'text-[#A855F7]',
        },
        {
            label: 'ACTIVE BOTS',
            value: '1,250+',
            icon: Bot,
            color: 'text-[#3B82F6]',
        },
        {
            label: 'AVG LATENCY',
            value: '12ms',
            icon: Cpu,
            color: 'text-[#EC489A]',
        }
    ]

    return (
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
            {stats.map((stat, i) => (
                <div
                    key={i}
                    className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[rgba(18,22,40,0.7)] border border-[rgba(114,137,218,0.3)] backdrop-blur-xl group hover:border-[#A855F7]/50 transition-all cursor-default hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                >
                    <div className="flex items-center gap-2 mb-1">
                        <stat.icon className={`w-4 h-4 ${stat.color}`} />
                        <span className="text-[10px] font-medium text-[#6B7DB3] tracking-wider">{stat.label}</span>
                    </div>
                    <span className="text-xl font-bold text-white group-hover:text-[#A855F7] transition-colors">{stat.value}</span>
                </div>
            ))}
        </div>
    )
}
