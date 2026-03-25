import { motion } from 'framer-motion'

export default function AgentTerminal() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-[380px] lg:w-[440px] relative group"
        >
            {/* Terminal frame */}
            <div className="relative bg-[rgba(18,22,40,0.9)] rounded-[28px] overflow-hidden shadow-2xl border border-[rgba(114,137,218,0.3)]" style={{ boxShadow: '0 8px 40px rgba(168, 85, 247, 0.15)' }}>

                {/* Scanline overlay */}
                <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.02]" style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(168,85,247,0.05) 2px, rgba(168,85,247,0.05) 4px)'
                }} />

                {/* Header bar */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-[rgba(10,12,26,0.8)] border-b border-[rgba(114,137,218,0.2)]">
                    {/* Window controls */}
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-[#F7685B] hover:brightness-110 transition-all" />
                            <div className="w-3 h-3 rounded-full bg-[#F0B90B] hover:brightness-110 transition-all" />
                            <div className="w-3 h-3 rounded-full bg-[#10B981] hover:brightness-110 transition-all" />
                        </div>
                    </div>
                    {/* Title */}
                    <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
                        <span className="text-[#A0B3E0] text-xs font-medium">NOFX Agent Terminal</span>
                    </div>
                    {/* Live indicator */}
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-[#10B981]/10 border border-[#10B981]/30">
                        <div className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-pulse" />
                        <span className="text-[#10B981] text-[10px] font-medium uppercase tracking-wider">Live</span>
                    </div>
                </div>

                {/* Portfolio PnL Section */}
                <div className="p-4 border-b border-[rgba(114,137,218,0.15)]">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[#6B7DB3] text-xs font-medium uppercase tracking-wider">Portfolio PnL</span>
                        <div className="flex gap-1">
                            <button className="px-2 py-0.5 bg-[#A855F7]/20 border border-[#A855F7]/30 rounded-lg text-[10px] text-[#A855F7] font-medium">24H</button>
                            <button className="px-2 py-0.5 text-[10px] text-[#4A5578] hover:text-[#A0B3E0] transition-colors">7D</button>
                            <button className="px-2 py-0.5 text-[10px] text-[#4A5578] hover:text-[#A0B3E0] transition-colors">30D</button>
                        </div>
                    </div>
                    <div className="flex items-baseline gap-3">
                        <span className="text-3xl font-bold text-[#10B981] tracking-tight">+$12,847.50</span>
                        <span className="text-[#10B981]/80 text-sm font-medium">+8.42%</span>
                    </div>

                    {/* Chart Area */}
                    <div className="mt-4 h-16 rounded-xl overflow-hidden relative">
                        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 64">
                            <defs>
                                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#EC489A" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="#EC489A" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <path
                                d="M0,56 C40,52 80,48 120,40 C160,32 200,28 240,24 C280,20 320,16 360,12 L400,8 L400,64 L0,64 Z"
                                fill="url(#chartGradient)"
                            />
                            <path
                                d="M0,56 C40,52 80,48 120,40 C160,32 200,28 240,24 C280,20 320,16 360,12 L400,8"
                                fill="none"
                                stroke="#EC489A"
                                strokeWidth="1.5"
                            />
                            {/* Data points */}
                            <circle cx="120" cy="40" r="3" fill="#F0B90B" className="drop-shadow-[0_0_4px_rgba(240,185,11,0.8)]" />
                            <circle cx="240" cy="24" r="3" fill="#F0B90B" className="drop-shadow-[0_0_4px_rgba(240,185,11,0.8)]" />
                            <circle cx="360" cy="12" r="3" fill="#F0B90B" className="drop-shadow-[0_0_4px_rgba(240,185,11,0.8)]" />
                        </svg>
                    </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-3 divide-x divide-[rgba(114,137,218,0.15)] border-b border-[rgba(114,137,218,0.15)]">
                    <div className="p-3 text-center">
                        <div className="text-[#6B7DB3] text-[10px] font-medium uppercase tracking-wider mb-1">OI</div>
                        <div className="text-white font-bold">$847M</div>
                        <div className="text-[#10B981] text-[10px]">+2.1%</div>
                    </div>
                    <div className="p-3 text-center">
                        <div className="text-[#6B7DB3] text-[10px] font-medium uppercase tracking-wider mb-1">Netflow</div>
                        <div className="text-[#10B981] font-bold">+$124M</div>
                        <div className="text-[#6B7DB3] text-[10px]">24h inflow</div>
                    </div>
                    <div className="p-3 text-center">
                        <div className="text-[#6B7DB3] text-[10px] font-medium uppercase tracking-wider mb-1">L/S Ratio</div>
                        <div className="text-white font-bold">1.24</div>
                        <div className="flex gap-0.5 mt-1 px-2">
                            <div className="h-1 bg-[#10B981]/60 rounded-l flex-[55]" />
                            <div className="h-1 bg-[#F7685B]/60 rounded-r flex-[45]" />
                        </div>
                    </div>
                </div>

                {/* Order Book */}
                <div className="p-4 border-b border-[rgba(114,137,218,0.15)]">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[#A0B3E0] text-xs font-medium uppercase tracking-wider">Order Book</span>
                        <span className="text-[#6B7DB3] text-[10px]">Spread: <span className="text-[#A855F7]">0.02%</span></span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        {/* Asks */}
                        <div className="space-y-1">
                            {[
                                { price: '97,289.50', amount: '2.451', depth: 70 },
                                { price: '97,267.00', amount: '1.832', depth: 55 },
                                { price: '97,251.00', amount: '0.945', depth: 30 },
                            ].map((ask, i) => (
                                <div key={i} className="relative flex justify-between text-[11px] py-1 px-1.5 rounded-md">
                                    <div className="absolute inset-0 bg-[#F7685B]/10 rounded-md" style={{ width: `${ask.depth}%` }} />
                                    <span className="relative text-[#F7685B]">{ask.price}</span>
                                    <span className="relative text-[#6B7DB3]">{ask.amount}</span>
                                </div>
                            ))}
                        </div>
                        {/* Bids */}
                        <div className="space-y-1">
                            {[
                                { price: '97,244.50', amount: '3.127', depth: 85 },
                                { price: '97,221.00', amount: '4.592', depth: 100 },
                                { price: '97,198.00', amount: '1.845', depth: 50 },
                            ].map((bid, i) => (
                                <div key={i} className="relative flex justify-between text-[11px] py-1 px-1.5 rounded-md">
                                    <div className="absolute inset-0 bg-[#10B981]/10 rounded-md" style={{ width: `${bid.depth}%` }} />
                                    <span className="relative text-[#10B981]">{bid.price}</span>
                                    <span className="relative text-[#6B7DB3]">{bid.amount}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Active Positions */}
                <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[#A0B3E0] text-xs font-medium uppercase tracking-wider">Positions</span>
                        <span className="text-[#10B981] text-xs font-medium">+$12,847</span>
                    </div>
                    <div className="space-y-2">
                        {[
                            { coin: 'BTC', name: 'BTC-PERP', size: '0.5', profit: '+$6,420', percent: '+12.8%', color: '#F7931A' },
                            { coin: 'ETH', name: 'ETH-PERP', size: '3.2', profit: '+$4,127', percent: '+7.6%', color: '#627EEA' },
                            { coin: 'BNB', name: 'BNB-PERP', size: '8.5', profit: '+$2,300', percent: '+5.2%', color: '#F3BA2F' },
                        ].map((pos, i) => (
                            <div key={i} className="flex items-center justify-between py-2 px-2 rounded-xl bg-[rgba(18,22,40,0.5)] hover:bg-[rgba(25,30,50,0.6)] transition-colors border border-transparent hover:border-[rgba(168,85,247,0.2)]">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold border"
                                        style={{
                                            backgroundColor: pos.color + '15',
                                            borderColor: pos.color + '30',
                                            color: pos.color
                                        }}
                                    >
                                        {pos.coin}
                                    </div>
                                    <div>
                                        <div className="text-white text-sm font-medium">{pos.name}</div>
                                        <div className="flex items-center gap-2 text-[10px]">
                                            <span className="text-[#10B981] bg-[#10B981]/10 px-1.5 py-0.5 rounded-md font-medium">LONG</span>
                                            <span className="text-[#6B7DB3]">{pos.size} {pos.coin}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-[#10B981] font-medium">{pos.profit}</div>
                                    <div className="text-[#10B981]/70 text-[10px]">{pos.percent}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer status bar */}
                <div className="px-4 py-2 bg-[rgba(10,12,26,0.8)] border-t border-[rgba(114,137,218,0.2)] flex items-center justify-between">
                    <div className="flex items-center gap-3 text-[10px] text-[#6B7DB3]">
                        <span className="flex items-center gap-1">
                            <div className="w-1.5 h-1.5 bg-[#10B981] rounded-full" />
                            Connected
                        </span>
                        <span>Latency: 12ms</span>
                    </div>
                    <div className="text-[10px] text-[#6B7DB3]">
                        mainnet v2.4.0
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
