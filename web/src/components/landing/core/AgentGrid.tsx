import { motion } from 'framer-motion'
import { TrendingUp, Layers, Zap, Hexagon, Crosshair } from 'lucide-react'
import { useAuth } from '../../../contexts/AuthContext'

const agents = [
    {
        name: "ALPHA-1",
        class: "SCALPER",
        desc: "High-frequency microstructure exploitation.",
        apy: "142%",
        winRate: "68%",
        risk: "HIGH",
        color: "text-[#EC489A]",
        border: "border-[#EC489A]/40",
        bg_glow: "shadow-[0_0_30px_rgba(236,72,153,0.1)]",
        icon: Zap
    },
    {
        name: "BETA-X",
        class: "SWING_OPS",
        desc: "Multi-day trend extraction engine.",
        apy: "89%",
        winRate: "55%",
        risk: "MED",
        color: "text-[#3B82F6]",
        border: "border-[#3B82F6]/40",
        bg_glow: "shadow-[0_0_30px_rgba(59,130,246,0.1)]",
        icon: TrendingUp
    },
    {
        name: "GAMMA-RAY",
        class: "ARBITRAGE",
        desc: "Low-risk spatial price equalization.",
        apy: "24%",
        winRate: "99%",
        risk: "LOW",
        color: "text-[#A855F7]",
        border: "border-[#A855F7]/40",
        bg_glow: "shadow-[0_0_30px_rgba(168,85,247,0.1)]",
        icon: Layers
    },
]

export default function AgentGrid() {
    const { user } = useAuth()

    const handleInitialize = () => {
        if (user) {
            window.location.href = '/strategy-market'
        } else {
            window.location.href = '/login'
        }
    }

    return (
        <section id="market-scanner" className="py-16 md:py-24 relative overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 100%, #0A0C1A, #03050C)' }}>

            {/* Background Details */}
            <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
                <Hexagon className="w-64 h-64 text-[#A855F7]" strokeWidth={0.5} />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-16 gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-[#A855F7] font-medium text-xs mb-2 tracking-widest uppercase">
                            <Crosshair className="w-4 h-4" /> MARKET SELECT
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
                            STRATEGY <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] to-[#EC489A]">UNITS</span>
                        </h2>
                    </div>
                    <div className="text-right text-xs text-[#6B7DB3] max-w-xs">
                        SELECT AN AUTONOMOUS AGENT TO BEGIN DEPLOYMENT. UNITS ARE PRE-TRAINED ON HISTORICAL TICKS.
                    </div>
                </div>

                {/* Grid Container */}
                <div className="flex flex-row md:grid md:grid-cols-3 gap-4 md:gap-8 overflow-x-auto md:overflow-visible pb-12 md:pb-0 snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 scrollbar-hide">
                    {agents.map((agent, i) => {
                        const Icon = agent.icon

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={`group relative bg-[rgba(18,22,40,0.7)] backdrop-blur-xl border ${agent.border} overflow-hidden transition-all duration-300 min-w-[85vw] md:min-w-0 snap-center shrink-0 rounded-[28px] hover:shadow-[0_0_0_2px_rgba(168,85,247,0.4)]`}
                            >
                                {/* Top glow decoration */}
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#A855F7]/20 to-transparent"></div>

                                <div className="p-8 relative z-10">
                                    {/* Header */}
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="p-3 bg-[rgba(18,22,40,0.8)] rounded-xl border border-[rgba(114,137,218,0.2)]">
                                            <Icon className={`w-8 h-8 ${agent.color}`} />
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[10px] text-[#6B7DB3] uppercase">Class</div>
                                            <div className={`font-bold tracking-wider ${agent.color}`}>{agent.class}</div>
                                        </div>
                                    </div>

                                    {/* Name & Desc */}
                                    <h3 className="text-3xl font-bold text-white mb-2 tracking-tight group-hover:text-[#A855F7] transition-colors">{agent.name}</h3>
                                    <p className="text-[#6B7DB3] text-sm mb-8 leading-relaxed h-10">{agent.desc}</p>

                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-3 gap-px bg-[rgba(18,22,40,0.5)] border border-[rgba(114,137,218,0.2)] rounded-xl overflow-hidden mb-8">
                                        <div className="bg-[rgba(18,22,40,0.6)] p-3 text-center group-hover:bg-[rgba(25,30,50,0.6)] transition-colors">
                                            <div className="text-[10px] text-[#6B7DB3] uppercase mb-1">APY</div>
                                            <div className="text-[#10B981] font-bold">{agent.apy}</div>
                                        </div>
                                        <div className="bg-[rgba(18,22,40,0.6)] p-3 text-center group-hover:bg-[rgba(25,30,50,0.6)] transition-colors">
                                            <div className="text-[10px] text-[#6B7DB3] uppercase mb-1">Win %</div>
                                            <div className="text-white font-bold">{agent.winRate}</div>
                                        </div>
                                        <div className="bg-[rgba(18,22,40,0.6)] p-3 text-center group-hover:bg-[rgba(25,30,50,0.6)] transition-colors">
                                            <div className="text-[10px] text-[#6B7DB3] uppercase mb-1">Risk</div>
                                            <div className={`${agent.color} font-bold`}>{agent.risk}</div>
                                        </div>
                                    </div>

                                    {/* Action Btn */}
                                    <button
                                        onClick={handleInitialize}
                                        className="w-full py-4 text-xs font-bold uppercase tracking-[0.2em] border border-[rgba(114,137,218,0.3)] hover:border-[#A855F7]/50 hover:bg-[#A855F7]/10 transition-all flex items-center justify-center gap-2 group-hover:text-white cursor-pointer rounded-xl text-[#A0B3E0]"
                                    >
                                        INITIALIZE
                                    </button>
                                </div>

                                {/* Decorative Background Elements */}
                                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-gradient-to-br from-[#A855F7]/10 to-transparent rounded-full blur-2xl group-hover:opacity-50 transition-opacity opacity-20"></div>

                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
