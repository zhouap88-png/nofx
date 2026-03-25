import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface LogEntry {
    id: number
    time: string
    type: string
    msg: string
    color: string
}

const generateLog = (id: number): LogEntry => {
    const types = ['EXE', 'ARB', 'LIQ', 'NET', 'SYS']
    const pairs = ['BTC-USDT', 'ETH-PERP', 'SOL-USDT', 'BNB-BUSD']
    const actions = ['BUY', 'SELL', 'SHORT', 'LONG']
    const type = types[Math.floor(Math.random() * types.length)]

    let msg = ''
    let color = ''

    switch (type) {
        case 'EXE':
            msg = `BOT-${Math.floor(Math.random() * 99)} ${actions[Math.floor(Math.random() * 4)]} ${pairs[Math.floor(Math.random() * 4)]} @ ${Math.floor(Math.random() * 60000)}`
            color = 'text-[#10B981]'
            break;
        case 'ARB':
            msg = `Spread detected: BINANCE <> BYBIT (${(Math.random()).toFixed(3)}%)`
            color = 'text-[#A855F7]'
            break;
        case 'LIQ':
            msg = `Liquidation Alert: ${pairs[Math.floor(Math.random() * 4)]} $${Math.floor(Math.random() * 100)}k REKT`
            color = 'text-[#F7685B]'
            break;
        case 'NET':
            msg = `Block propagation latency < ${Math.floor(Math.random() * 10)}ms`
            color = 'text-[#6B7DB3]'
            break;
        default:
            msg = `System optimization cycle complete. Allocating resources.`
            color = 'text-[#3B82F6]'
    }

    return { id, time: new Date().toLocaleTimeString('en-US', { hour12: false }) + '.' + Math.floor(Math.random() * 999), type, msg, color }
}

export default function LiveFeed() {
    const [logs, setLogs] = useState<LogEntry[]>([])

    useEffect(() => {
        // Initial population
        const initialLogs = Array.from({ length: 8 }).map((_, i) => generateLog(i))
        setLogs(initialLogs)

        const interval = setInterval(() => {
            setLogs(prev => {
                const newLog = generateLog(Date.now())
                return [newLog, ...prev.slice(0, 7)]
            })
        }, 800) // Fast 800ms updates for HFT feel

        return () => clearInterval(interval)
    }, [])

    return (
        <section className="w-full bg-[#03050C] border-y border-[rgba(114,137,218,0.15)] py-1 overflow-hidden relative">
            <div className="absolute inset-0 bg-scanlines opacity-5 pointer-events-none"></div>

            <div className="max-w-[1920px] mx-auto px-4 flex flex-col md:flex-row gap-0 md:gap-8 items-stretch h-[240px] md:h-12 text-xs">

                {/* Left Status Bar (Static) */}
                <div className="hidden md:flex items-center gap-6 text-[#6B7DB3] border-r border-[rgba(114,137,218,0.1)] pr-6 shrink-0">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-pulse"></div>
                        <span className="font-medium text-[#A0B3E0]">WS_CONN: STABLE</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[#A855F7]">TPS: 48,291</span>
                    </div>
                </div>

                {/* Right Scrolling Log - Vertical on mobile, Single line ticker on Desktop */}
                <div className="flex-1 overflow-hidden relative text-[10px] md:text-sm h-full flex items-center">

                    {/* Desktop View: Single Line Fade */}
                    <div className="hidden md:block w-full h-full relative">
                        {logs.slice(0, 1).map((log) => (
                            <motion.div
                                key={log.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="absolute inset-0 flex items-center gap-4"
                            >
                                <span className="text-[#4A5578]">[{log.time}]</span>
                                <span className={`font-bold w-10 ${log.type === 'LIQ' ? 'text-[#F7685B] bg-[#F7685B]/10 px-1 rounded-md' :
                                    log.type === 'ARB' ? 'text-[#A855F7] bg-[#A855F7]/10 px-1 rounded-md' :
                                        log.type === 'EXE' ? 'text-[#10B981]' : 'text-[#6B7DB3]'
                                    }`}>{log.type}</span>
                                <span className={`${log.color}`}>{log.msg}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Mobile View: Vertical Stack */}
                    <div className="md:hidden flex flex-col gap-2 w-full p-4 h-full overflow-hidden">
                        {logs.map((log) => (
                            <div key={log.id} className="flex gap-2 w-full truncate border-b border-[rgba(114,137,218,0.1)] pb-1 last:border-0">
                                <span className="text-[#4A5578] w-16 shrink-0">{log.time.split('.')[0]}</span>
                                <span className={`font-bold w-8 shrink-0 ${log.type === 'LIQ' ? 'text-[#F7685B]' :
                                    log.type === 'ARB' ? 'text-[#A855F7]' :
                                        'text-[#6B7DB3]'
                                    }`}>{log.type}</span>
                                <span className={`${log.color} truncate`}>{log.msg}</span>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    )
}
