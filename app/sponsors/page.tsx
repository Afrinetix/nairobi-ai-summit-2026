'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Star, Zap, Crown, Building2, Mail, Phone, Globe, ArrowRight, Shield } from 'lucide-react'
import Link from 'next/link'
import SectionHeader from '@/components/SectionHeader'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const tiers = [
  {
    name: 'Bronze',
    icon: Shield,
    price: '$1,000 – $5,000',
    color: '#cd7f32',
    gradient: 'from-amber-700 to-amber-900',
    benefits: [
      'Company logo on summit website',
      'Social media mentions (3x)',
      '2 delegate passes',
      'Logo in event materials',
      'Exhibitor listing in summit app',
    ],
    missing: [
      'Booth space',
      'Speaking opportunities',
      'VIP networking access',
      'Brand video feature',
      'Dedicated email blast',
    ],
    popular: false,
  },
  {
    name: 'Silver',
    icon: Star,
    price: '$5,000 – $10,000',
    color: '#C0C0C0',
    gradient: 'from-gray-400 to-gray-600',
    benefits: [
      'Premium logo placement',
      'Social media features (8x)',
      '5 delegate passes',
      '6sqm exhibition booth',
      'Summit app profile',
      'Email feature to 10K+ audience',
      'Brand in digital media kit',
    ],
    missing: [
      'Speaking opportunity',
      'VIP roundtable access',
      'Brand video feature',
      'Dedicated email blast',
    ],
    popular: false,
  },
  {
    name: 'Gold',
    icon: Zap,
    price: '$10,000 – $20,000',
    color: '#f59e0b',
    gradient: 'from-yellow-400 to-amber-600',
    benefits: [
      'Premium brand placement (all materials)',
      '15 delegate passes + 2 VIP passes',
      '12sqm exhibition booth',
      '1 speaking slot (30 min)',
      'Social media campaign (15+ posts)',
      'Branding on all stage screens',
      'Investor-startup matchmaking',
      'Dedicated email to full audience',
      'Post-event report & analytics',
    ],
    missing: [
      'Keynote stage access',
      'Full brand suite',
    ],
    popular: true,
  },
  {
    name: 'Platinum',
    icon: Crown,
    price: '$20,000+',
    color: '#e5e4e2',
    gradient: 'from-violet-400 to-blue-600',
    benefits: [
      'Title sponsorship naming rights',
      '30 delegate passes + 5 VIP',
      '24sqm premium booth (custom)',
      'Keynote speaking opportunity',
      'Exclusive VIP dinner hosting',
      'Full brand integration (print, digital, stage)',
      'Dedicated press release & PR coverage',
      'Social media mega-campaign (30+ posts)',
      'Full media kit & brand video feature',
      'Post-event impact report',
      'Priority exhibitor placement',
      'Year-round digital partnership',
    ],
    missing: [],
    popular: false,
  },
]

const partnerTypes = [
  { title: 'Technology Partner', desc: 'Deep integration opportunities for tech companies driving AI infrastructure.', color: '#3b82f6' },
  { title: 'Academic Partner', desc: 'Research collaborations, talent pipelines, and thought leadership slots.', color: '#8b5cf6' },
  { title: 'Government Partner', desc: 'Policy co-creation, ministerial visibility, and diplomatic engagement.', color: '#22d3ee' },
  { title: 'Media Partner', desc: 'Content collaboration, exclusive coverage rights, and audience amplification.', color: '#f59e0b' },
  { title: 'Startup Partner', desc: 'Pitch stage access, investor matching, and accelerator programming.', color: '#10b981' },
  { title: 'NGO / Impact Partner', desc: 'Mission-aligned partnerships advancing inclusive AI across Africa.', color: '#ec4899' },
]

const budgetRanges = [
  'Under $1,000',
  '$1,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000 – $20,000',
  '$20,000+',
]

const partnerInterests = [
  'Platinum Sponsorship',
  'Gold Sponsorship',
  'Silver Sponsorship',
  'Bronze Sponsorship',
  'Exhibition Booth',
  'Speaking Opportunity',
  'Media Partnership',
  'Technology Partnership',
  'Academic Partnership',
  'Government Partnership',
  'Custom Package',
]

const existingPartners = [
  'Microsoft', 'Google', 'IBM', 'Oracle', 'Safaricom',
  'MTN', 'Equity Bank', 'Mastercard', 'Meta', 'Amazon Web Services',
  'Andela', 'Flutterwave', 'M-Pesa', 'Stanbic Bank', 'Liquid Intelligent Technologies',
]

export default function SponsorsPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    budget: '',
    interest: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="hero-bg absolute inset-0" />
        <div className="grid-pattern absolute inset-0 opacity-40" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl animate-float-delayed" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-yellow-500/20 mb-8"
          >
            <Crown size={12} className="text-yellow-400" />
            <span className="text-yellow-400 text-xs font-semibold tracking-wider uppercase">Sponsors & Partners</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6"
          >
            Position Your Brand at{' '}
            <span className="gradient-text">Africa&apos;s AI Epicentre</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Connect with 5,000+ delegates, 100+ investors, and 200+ startups.
            Sponsoring the Nairobi AI Summit is a direct line to Africa&apos;s most influential decision-makers.
          </motion.p>
        </div>
      </section>

      {/* Why Sponsor */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="Why Partner"
            title="The ROI of"
            highlight="Partnership"
            subtitle="Not just logo placement. Real business impact. Direct access to Africa's AI economy."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {[
              { icon: '🎯', title: 'Targeted Audience', desc: '5,000+ pre-qualified delegates: investors, CEOs, ministers, and innovators.' },
              { icon: '📣', title: 'Pan-African Reach', desc: '50+ countries represented with significant media amplification across the continent.' },
              { icon: '🤝', title: 'Deal Flow', desc: 'Direct matchmaking with startups, investors, and government procurement teams.' },
              { icon: '🏆', title: 'Brand Prestige', desc: 'Association with Africa\'s most prestigious AI platform elevates brand authority.' },
              { icon: '📊', title: 'Measurable Impact', desc: 'Full post-event analytics: reach, engagement, leads generated, and media coverage.' },
              { icon: '🌍', title: 'Continental Visibility', desc: 'Coverage across BBC Africa, Forbes Africa, TechCrunch, Quartz Africa and more.' },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 card-hover"
              >
                <span className="text-3xl mb-4 block">{item.icon}</span>
                <h3 className="text-white font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Packages"
            title="Sponsorship"
            highlight="Tiers"
            subtitle="Choose the partnership level that aligns with your brand objectives and investment."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {tiers.map((tier, i) => {
              const Icon = tier.icon
              return (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative rounded-3xl overflow-hidden ${tier.popular ? 'ring-2 ring-yellow-500/50' : ''}`}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: tier.popular ? 'none' : '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {tier.popular && (
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />
                  )}
                  {tier.popular && (
                    <div className="bg-gradient-to-r from-yellow-500 to-amber-500 text-black text-xs font-bold tracking-wider uppercase text-center py-2">
                      Most Popular
                    </div>
                  )}

                  <div className="p-7">
                    {/* Tier Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: `${tier.color}20` }}
                      >
                        <Icon size={18} style={{ color: tier.color }} />
                      </div>
                      <div>
                        <h3 className="text-white font-bold">{tier.name}</h3>
                        <p className="text-xs" style={{ color: tier.color }}>{tier.price}</p>
                      </div>
                    </div>

                    <div
                      className="h-px w-full mb-6"
                      style={{ background: `linear-gradient(90deg, ${tier.color}40, transparent)` }}
                    />

                    {/* Benefits */}
                    <div className="space-y-2.5 mb-6">
                      {tier.benefits.map((b) => (
                        <div key={b} className="flex items-start gap-2">
                          <CheckCircle size={14} className="text-green-400 mt-0.5 shrink-0" />
                          <span className="text-gray-300 text-xs">{b}</span>
                        </div>
                      ))}
                      {tier.missing.map((b) => (
                        <div key={b} className="flex items-start gap-2 opacity-30">
                          <div className="w-3.5 h-px bg-gray-600 mt-[7px] shrink-0" />
                          <span className="text-gray-500 text-xs line-through">{b}</span>
                        </div>
                      ))}
                    </div>

                    <a
                      href="#inquiry"
                      className="block text-center py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                      style={{
                        background: `linear-gradient(135deg, ${tier.color}30, ${tier.color}15)`,
                        color: tier.color,
                        border: `1px solid ${tier.color}40`,
                      }}
                    >
                      Enquire Now
                    </a>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Partner Types */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="Partnership Types"
            title="More Ways to"
            highlight="Partner"
            subtitle="Beyond traditional sponsorship — we offer strategic partnerships tailored to your mission."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
            {partnerTypes.map((type, i) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-6 card-hover group"
              >
                <div
                  className="w-3 h-12 rounded-full mb-5 group-hover:h-16 transition-all"
                  style={{ background: `linear-gradient(to bottom, ${type.color}, ${type.color}40)` }}
                />
                <h3 className="text-white font-bold mb-2">{type.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{type.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Existing Partners */}
      <section className="py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-600 tracking-widest uppercase mb-10">Our Sponsors & Partners</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {existingPartners.map((partner) => (
              <motion.div
                key={partner}
                whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.2)' }}
                className="px-6 py-3.5 glass rounded-xl text-gray-400 hover:text-gray-200 font-semibold text-sm tracking-wide transition-all"
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry" className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl" />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="Partner Inquiry"
            title="Let&apos;s Build"
            highlight="Together"
            subtitle="Complete the form below and our partnerships team will respond within 24 hours."
          />

          <div className="mt-12 glass-card rounded-3xl p-8 md:p-12">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={32} className="text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Inquiry Received!</h3>
                <p className="text-gray-400">
                  Thank you for your interest. Our partnerships team will contact you within 24 hours at{' '}
                  <span className="text-blue-400">{formData.email}</span>
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center gap-3 mb-2 text-sm text-gray-400">
                  <Mail size={14} className="text-blue-400" />
                  <span>partner@nairobiaisummit.co.ke</span>
                  <span className="text-gray-600">·</span>
                  <Phone size={14} className="text-blue-400" />
                  <span>+254 700 000 000</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
                    { id: 'company', label: 'Company / Organisation', type: 'text', placeholder: 'Company name' },
                    { id: 'email', label: 'Business Email', type: 'email', placeholder: 'you@company.com' },
                    { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1 234 567 8900' },
                    { id: 'country', label: 'Country', type: 'text', placeholder: 'Your country' },
                  ].map((field) => (
                    <div key={field.id} className={field.id === 'country' ? 'sm:col-span-2' : ''}>
                      <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
                      <input
                        type={field.type}
                        value={formData[field.id as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                        placeholder={field.placeholder}
                        required
                        className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.06] transition-all"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Budget Range</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50 transition-all appearance-none"
                    >
                      <option value="" disabled className="bg-summit-dark">Select budget range</option>
                      {budgetRanges.map((b) => (
                        <option key={b} value={b} className="bg-summit-dark">{b}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Partnership Interest</label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50 transition-all appearance-none"
                    >
                      <option value="" disabled className="bg-summit-dark">Select partnership type</option>
                      {partnerInterests.map((p) => (
                        <option key={p} value={p} className="bg-summit-dark">{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message / Custom Requirements</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your goals and any specific requirements..."
                    className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2 text-base py-4"
                  style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', boxShadow: '0 0 40px rgba(37,99,235,0.3)' }}
                >
                  Submit Partnership Inquiry
                  <ArrowRight size={18} />
                </button>

                <p className="text-center text-xs text-gray-600">
                  We respond within 24 hours · All enquiries treated confidentially
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
