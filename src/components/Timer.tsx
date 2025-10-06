import { useState, useEffect } from 'react'

export default function Timer({ timeToEnd } : { timeToEnd:any }) {
    const [days, setDays] = useState(0);
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const getTimeUntil = () => {
            const deadline = timeToEnd ? parseInt(timeToEnd) * 1000 : 0
            const time = deadline - Date.now()
            if (time < 0) {
                setDays(0)
                setHours(0)
                setMinutes(0)
                setSeconds(0)
            } else {
                const seconds = Math.floor((time / 1000) % 60)
                const minutes = Math.floor((time / 1000 / 60) % 60)
                const hours = Math.floor((time / (1000 * 60 * 60)) % 24)
                const days = Math.floor(time / (1000 * 60 * 60 * 24))
                setDays(days)
                setHours(hours)
                setMinutes(minutes)
                setSeconds(seconds)
            }
        }
        const timer = setInterval(getTimeUntil, 1000)

        return () => {
            clearInterval(timer)
        }
    }, [timeToEnd])

    return (
        <div className="flex justify-center gap-4">
            <div className="countdown-unit bg-white/10 border border-white/10 rounded-xl p-5">
                <p className="text-2xl font-bold text-yellow-400 block">{days < 10 ? 0 : Math.floor(days / 10)}{days % 10}</p>
                <p className="text-xs text-slate-400 mt-1 capitalize">
                  Days
                </p>
            </div>
            <div className="countdown-unit bg-white/10 border border-white/10 rounded-xl p-5">
                <p className="text-2xl font-bold text-yellow-400 block">{hours < 10 ? 0 : Math.floor(hours / 10)}{hours % 10}</p>
                <p className="text-xs text-slate-400 mt-1 capitalize">
                  Hours
                </p>
            </div>
            <div className="countdown-unit bg-white/10 border border-white/10 rounded-xl p-5">
                <p className="text-2xl font-bold text-yellow-400 block">{minutes < 10 ? 0 : Math.floor(minutes / 10)}{minutes % 10}</p>
                <p className="text-xs text-slate-400 mt-1 capitalize">
                  Minutes
                </p>
            </div>
            <div className="countdown-unit bg-white/10 border border-white/10 rounded-xl p-5">
                <p className="text-2xl font-bold text-yellow-400 block">{seconds < 10 ? 0 : Math.floor(seconds / 10)}{seconds % 10}</p>
                <p className="text-xs text-slate-400 mt-1 capitalize">
                  Seconds
                </p>
            </div>
        </div>
    )
}
