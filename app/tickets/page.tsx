'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Ticket, AlertCircle, Shield, Clock, Star, ArrowRight, Zap, CreditCard, Smartphone } from 'lucide-react'
import CountdownTimer from '@/components/CountdownTimer'
import SectionHeader from '@/components/SectionHeader'

const ticketTypes = [
  {
    id: 'single',
    name: 'Single Day Pass',
    price: 1200,
    originalPrice: null,
    currency: 'KES',
    tag: null,
    tagColor: null,
    color: '#8b5cf6',
    seatsLeft: 482,
    totalSeats: 600,
    description: 'Perfect for attendees who want focused access for one day.',
    benefits: [
      'Access for 1 selected day',
      'All keynotes on chosen day',
      'Expo floor access',
      'Networking sessions',
      'Lunch included',
      'Digital event materials',
    ],
    excludes: [
      'Workshop access',
      'VIP networking dinner',
      'Startup pitch stage priority',
    ],
  },
  {
    id: 'full',
    name: 'Full Summit Pass',
    price: 2500,
    originalPrice: 3000,
    currency: 'KES',
    tag: 'BEST VALUE',
    tagColor: '#f59e0b',
    color: '#3b82f6',
    seatsLeft: 234,
    totalSeats: 800,
    description: 'Complete 3-day immersive summit experience. All access.',
    benefits: [
      'All 3 days — full access',
      'All keynotes & panels',
      'Expo floor (3 days)',
      'All workshop tracks',
      'Startup showcase access',
      '3x networking lunches',
      'AI Awards Gala ticket',
      'Priority seating',
      'Digital summit kit',
      'Post-event recordings',
    ],
    excludes: [],
  },
  {
    id: 'vip',
    name: 'VIP Executive Pass',
    price: 8500,
    originalPrice: 10000,
    currency: 'KES',
    tag: 'EXCLUSIVE',
    tagColor: '#a78bfa',
    color: '#7c3aed',
    seatsLeft: 45,
    totalSeats: 100,
    description: 'Elite access for executives, investors, and senior decision-makers.',
    benefits: [
      'All Full Summit Pass benefits',
      'VIP lounge access (3 days)',
      'Exclusive investor roundtables',
      'Private speaker meet & greet',
      'VIP networking dinner (all 3)',
      'Priority front-row seating',
      'Dedicated concierge service',
      'Premium summit kit (physical)',
      'VIP badge & lanyard',
      'Invitation to Africa AI Awards',
      'Post-summit investor directory',
    ],
    excludes: [],
  },
]

const paymentMethods = [
  { icon: Smartphone, name: 'M-Pesa', desc: 'Pay via Lipa na M-Pesa' },
  { icon: CreditCard, name: 'Card', desc: 'Visa, Mastercard, Amex' },
  { icon: Shield, name: 'Stripe', desc: 'Secure online payment' },
]

export default function TicketsPage() {
  const [quantities, setQuantities] = useState<Record<string, number>>({ single: 1, full: 1, vip: 1 })
  const [selected, setSelected] = useState<string | null>(null)

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, Math.min(10, (prev[id] || 1) + delta)),
    }))
  }

  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="hero-bg absolute inset-0" />
        <div className="grid-pattern absolute inset-0 opacity-40" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl animate-float-delayed" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
            <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">
              Limited Seats · Early Bird Pricing Active
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6"
          >
            Secure Your <span className="gradient-text">Seat</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 mb-10"
          >
            August 6–8, 2026 · BBS Mall, Nairobi, Kenya
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-3 text-sm text-gray-500 mb-12"
          >
            <div className="flex items-center gap-1.5">
              <AlertCircle size={14} className="text-amber-400" />
              <span className="text-amber-400 font-semibold">Early Bird ends June 30, 2026</span>
            </div>
          </motion.div>

          <CountdownTimer />
        </div>
      </section>

      {/* Ticket Cards */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="Ticket Options"
            title="Choose Your"
            highlight="Experience"
            subtitle="Three tiers of access. One extraordinary summit. Pick what fits your goals."
          />

          <div className="grid md:grid-cols-3 gap-6 mt-16">
            {ticketTypes.map((ticket, i) => {
              const urgencyPct = ((ticket.totalSeats - ticket.seatsLeft) / ticket.totalSeats) * 100
              const isSelected = selected === ticket.id

              return (
                <motion.div
                  key={ticket.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 ${
                    isSelected ? 'ring-2' : 'ring-0 hover:ring-1 hover:ring-white/20'
                  }`}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${isSelected ? ticket.color + '60' : 'rgba(255,255,255,0.08)'}`,
                    boxShadow: isSelected ? `0 0 40px ${ticket.color}20` : 'none',
                  }}
                  onClick={() => setSelected(isSelected ? null : ticket.id)}
                >
                  {/* Tag */}
                  {ticket.tag && (
                    <div
                      className="text-center py-2.5 text-xs font-bold tracking-widest uppercase"
                      style={{
                        background: `${ticket.tagColor}20`,
                        color: ticket.tagColor,
                        borderBottom: `1px solid ${ticket.tagColor}30`,
                      }}
                    >
                      {ticket.tag}
                    </div>
                  )}

                  <div className="p-7">
                    {/* Header */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">{ticket.name}</h3>
                        <div
                          className="w-4 h-4 rounded-full border-2 transition-all"
                          style={{
                            borderColor: ticket.color,
                            background: isSelected ? ticket.color : 'transparent',
                            boxShadow: isSelected ? `0 0 10px ${ticket.color}` : 'none',
                          }}
                        />
                      </div>
                      <p className="text-gray-500 text-sm">{ticket.description}</p>
                    </div>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-end gap-2">
                        <span className="text-4xl font-black font-display" style={{ color: ticket.color }}>
                          KES {ticket.price.toLocaleString()}
                        </span>
                        <span className="text-sm text-gray-600 pb-1">/ person</span>
                      </div>
                      {ticket.originalPrice && (
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-gray-600 line-through">
                            KES {ticket.originalPrice.toLocaleString()}
                          </span>
                          <span
                            className="text-xs font-bold px-2 py-0.5 rounded-lg"
                            style={{ background: '#22c55e20', color: '#4ade80' }}
                          >
                            Save {Math.round(((ticket.originalPrice - ticket.price) / ticket.originalPrice) * 100)}%
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Urgency bar */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-gray-500 flex items-center gap-1">
                          <Clock size={11} />
                          {ticket.seatsLeft} seats remaining
                        </span>
                        <span style={{ color: urgencyPct > 70 ? '#f87171' : '#fbbf24' }}>
                          {urgencyPct > 70 ? 'Almost sold out!' : `${Math.round(urgencyPct)}% sold`}
                        </span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${urgencyPct}%`,
                            background: urgencyPct > 70
                              ? 'linear-gradient(90deg, #f59e0b, #ef4444)'
                              : `linear-gradient(90deg, ${ticket.color}, ${ticket.color}80)`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-sm text-gray-400">Qty:</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => { e.stopPropagation(); updateQty(ticket.id, -1) }}
                          className="w-8 h-8 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all font-bold"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-white font-bold">{quantities[ticket.id]}</span>
                        <button
                          onClick={(e) => { e.stopPropagation(); updateQty(ticket.id, 1) }}
                          className="w-8 h-8 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all font-bold"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm text-gray-500">
                        = <span className="text-white font-semibold">KES {(ticket.price * quantities[ticket.id]).toLocaleString()}</span>
                      </span>
                    </div>

                    {/* Benefits */}
                    <div className="space-y-2 mb-6">
                      {ticket.benefits.map((b) => (
                        <div key={b} className="flex items-start gap-2">
                          <CheckCircle size={13} className="mt-0.5 shrink-0" style={{ color: ticket.color }} />
                          <span className="text-gray-300 text-xs">{b}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <button
                      className="w-full py-3.5 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95"
                      style={{
                        background: `linear-gradient(135deg, ${ticket.color}, ${ticket.color}80)`,
                        boxShadow: `0 0 30px ${ticket.color}30`,
                      }}
                    >
                      Register — {ticket.name}
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Payment methods */}
          <div className="mt-12 text-center">
            <p className="text-xs text-gray-600 tracking-widest uppercase mb-5">Secure Payment Methods</p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              {paymentMethods.map((method) => {
                const Icon = method.icon
                return (
                  <div key={method.name} className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl">
                    <Icon size={16} className="text-blue-400" />
                    <div>
                      <div className="text-white text-xs font-semibold">{method.name}</div>
                      <div className="text-gray-600 text-[10px]">{method.desc}</div>
                    </div>
                  </div>
                )
              })}
            </div>
            <p className="mt-4 text-xs text-gray-600">
              256-bit SSL encryption · PCI DSS compliant · 30-day refund policy
            </p>
          </div>
        </div>
      </section>

      {/* Group discount */}
      <section className="py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(37,99,235,0.12) 0%, rgba(124,58,237,0.12) 100%)',
              border: '1px solid rgba(59,130,246,0.2)',
            }}
          >
            <Star size={32} className="text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold font-display text-white mb-3">
              Group & Corporate Discounts
            </h3>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              Bringing a team? Groups of 5+ receive 15% off. Groups of 10+ receive 25% off.
              Corporate packages also available with custom invoicing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:tickets@nairobiaisummit.co.ke" className="btn-primary inline-flex items-center gap-2">
                <Ticket size={16} />
                Request Group Pricing
              </a>
              <a href="mailto:tickets@nairobiaisummit.co.ke" className="btn-outline inline-flex items-center gap-2">
                Corporate Invoice
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
