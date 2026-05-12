'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface TimeUnit {
  value: number
  label: string
}

function TimeBlock({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, '0')

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div
          className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-2xl flex items-center justify-center relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(139,92,246,0.12) 100%)',
            border: '1px solid rgba(59,130,246,0.25)',
            boxShadow: '0 0 30px rgba(59,130,246,0.1), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}
        >
          <span className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono gradient-text-blue tabular-nums">
            {display}
          </span>
          {/* Separator line */}
          <div className="absolute left-0 right-0 top-1/2 h-px bg-white/5" />
        </div>
        {/* Glow */}
        <div className="absolute inset-0 rounded-2xl bg-blue-500/5 blur-xl -z-10" />
      </div>
      <span className="mt-2.5 text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-gray-500">
        {label}
      </span>
    </div>
  )
}

export default function CountdownTimer({ className = '' }: { className?: string }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const target = new Date('2026-08-06T09:00:00+03:00')

    const calculate = () => {
      const now = new Date()
      const diff = target.getTime() - now.getTime()

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }

    calculate()
    const interval = setInterval(calculate, 1000)
    return () => clearInterval(interval)
  }, [])

  if (!mounted) return null

  const units: TimeUnit[] = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ]

  return (
    <div className={`${className}`}>
      <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 text-center mb-5">
        Event Starts In
      </p>
      <div className="flex items-start gap-3 sm:gap-4 md:gap-5 justify-center">
        {units.map((unit, i) => (
          <div key={unit.label} className="flex items-start gap-3 sm:gap-4 md:gap-5">
            <TimeBlock value={unit.value} label={unit.label} />
            {i < units.length - 1 && (
              <div className="mt-6 sm:mt-8 md:mt-9 text-2xl sm:text-3xl font-bold gradient-text-blue opacity-60">
                :
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
