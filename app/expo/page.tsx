'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Building2, Users, Globe, TrendingUp, Zap, ArrowRight, CheckCircle, Star } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import AnimatedCounter from '@/components/AnimatedCounter'

const boothPackages = [
  {
    name: 'Startup Booth',
    size: '4 sqm',
    price: '$800',
    color: '#22d3ee',
    features: ['4sqm shell booth', '2 exhibitor passes', 'Power & WiFi', 'Exhibitor listing', 'Startup badge'],
  },
  {
    name: 'Standard Booth',
    size: '9 sqm',
    price: '$2,500',
    color: '#3b82f6',
    popular: false,
    features: ['9sqm custom booth', '4 exhibitor passes', 'Premium shell', 'Company signage', 'Lead capture app', 'Demo area'],
  },
  {
    name: 'Premium Booth',
    size: '18 sqm',
    price: '$6,000',
    color: '#8b5cf6',
    popular: true,
    features: ['18sqm fully custom', '8 exhibitor passes', 'Premium location', 'LED signage', 'AV equipment', 'Meeting pods', 'Dedicated host', 'Post-event leads'],
  },
  {
    name: 'Pavilion',
    size: '36 sqm+',
    price: 'Custom',
    color: '#f59e0b',
    features: ['36sqm+ national/sector pavilion', 'Unlimited exhibitor passes', 'Stage access', 'Branded feature wall', 'Private meeting suite', 'VIP hosting rights', 'Concierge service', 'Full AV production'],
  },
]

const expoStats = [
  { value: 300, suffix: '+', label: 'Exhibitors', color: '#3b82f6' },
  { value: 50000, suffix: '+', label: 'Sq. Feet of Space', color: '#8b5cf6' },
  { value: 15, suffix: '+', label: 'Themed Pavilions', color: '#22d3ee' },
  { value: 5000, suffix: '+', label: 'Visitors Over 3 Days', color: '#f59e0b' },
]

const pavilions = [
  { name: 'AI & Machine Learning', icon: '🤖', color: '#3b82f6' },
  { name: 'Fintech & Finance AI', icon: '💳', color: '#8b5cf6' },
  { name: 'Health-Tech AI', icon: '🏥', color: '#22d3ee' },
  { name: 'Agri-AI & ClimaTech', icon: '🌱', color: '#10b981' },
  { name: 'EdTech & AI Skills', icon: '📚', color: '#f59e0b' },
  { name: 'Gov-Tech & Smart Cities', icon: '🏛️', color: '#6366f1' },
  { name: 'Startup Launch Pad', icon: '🚀', color: '#ec4899' },
  { name: 'Investor Hub', icon: '💼', color: '#14b8a6' },
  { name: 'Robotics & Hardware', icon: '⚙️', color: '#f97316' },
  { name: 'National Pavilions', icon: '🌍', color: '#8b5cf6' },
]

export default function ExpoPage() {
  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=1400&q=80"
            alt="Expo Floor"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(3,7,17,0.95) 50%, rgba(3,7,17,0.7) 100%)' }} />
          <div className="grid-pattern absolute inset-0 opacity-30" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-8"
            >
              <Building2 size={12} className="text-purple-400" />
              <span className="text-purple-400 text-xs font-semibold tracking-wider uppercase">Expo & Exhibition</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6"
            >
              Africa&apos;s Biggest{' '}
              <span className="gradient-text">AI Expo</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-400 mb-8"
            >
              50,000+ sq. feet of pure innovation. 300+ exhibitors. Live demos, product launches,
              and the most concentrated gathering of African AI talent ever assembled.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#booth-packages" className="btn-primary inline-flex items-center gap-2" style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}>
                Book Exhibition Space
                <ArrowRight size={16} />
              </a>
              <Link href="/contact" className="btn-outline inline-flex items-center gap-2">
                Request Floor Plan
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-summit-dark relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {expoStats.map((stat) => (
              <div key={stat.label} className="text-center glass-card rounded-2xl p-6">
                <div className="text-4xl font-bold font-display mb-2 tabular-nums" style={{ color: stat.color }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Exhibit */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Why Exhibit"
            title="Your Brand at the"
            highlight="Centre of Africa's AI Economy"
            subtitle="The expo floor is where deals are made, partnerships are forged, and innovations find their market."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {[
              { icon: Users, title: '5,000+ Decision Makers', desc: 'Direct access to ministers, CEOs, investors, and procurement leads from 50+ countries.', color: '#3b82f6' },
              { icon: TrendingUp, title: 'Live Demo Environment', desc: 'Dedicated demo areas with power, connectivity, and stage access for product showcases.', color: '#8b5cf6' },
              { icon: Globe, title: 'Pan-African Media Coverage', desc: 'Your brand featured across 50+ media partners including BBC Africa, Forbes, and TechCrunch.', color: '#22d3ee' },
              { icon: Zap, title: 'Lead Generation Machine', desc: 'Integrated lead capture app with real-time analytics and post-event qualified contact lists.', color: '#f59e0b' },
              { icon: Star, title: 'Investor Match-Making', desc: 'Structured meetings with 100+ active investors seeking African AI investment opportunities.', color: '#10b981' },
              { icon: Building2, title: 'Product Launch Platform', desc: 'Announce your latest product to Africa\'s most influential tech audience on the main stage.', color: '#ec4899' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-card rounded-2xl p-6 card-hover group"
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform" style={{ background: `${item.color}20` }}>
                    <Icon size={20} style={{ color: item.color }} />
                  </div>
                  <h3 className="text-white font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pavilions */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="Expo Floor"
            title="Themed"
            highlight="Pavilions"
            subtitle="The expo floor is organized into 10+ themed pavilions, each dedicated to a key sector of Africa's AI economy."
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-14">
            {pavilions.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ scale: 1.04, y: -3 }}
                className="glass-card rounded-2xl p-5 text-center cursor-pointer"
              >
                <span className="text-3xl mb-3 block">{p.icon}</span>
                <h3 className="text-white text-xs font-semibold leading-tight">{p.name}</h3>
                <div className="w-8 h-0.5 mx-auto mt-3 rounded-full" style={{ background: p.color }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booth Packages */}
      <section id="booth-packages" className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Exhibition Packages"
            title="Booth"
            highlight="Packages"
            subtitle="From startups to multinational corporations — we have the right exhibition solution for every brand."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {boothPackages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-3xl overflow-hidden ${pkg.popular ? 'ring-1' : ''}`}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: `1px solid ${pkg.popular ? pkg.color + '40' : 'rgba(255,255,255,0.08)'}`,
                  boxShadow: pkg.popular ? `0 0 0 1px ${pkg.color}60` : 'none',
                }}
              >
                {pkg.popular && (
                  <div
                    className="py-2 text-center text-xs font-bold tracking-widest uppercase"
                    style={{ background: `${pkg.color}20`, color: pkg.color }}
                  >
                    Most Popular
                  </div>
                )}

                <div className="p-7">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white mb-1">{pkg.name}</h3>
                    <p className="text-sm text-gray-500">{pkg.size} booth space</p>
                  </div>

                  <div className="mb-6">
                    <span className="text-3xl font-black font-display" style={{ color: pkg.color }}>{pkg.price}</span>
                    {pkg.price !== 'Custom' && <span className="text-gray-600 text-sm ml-1">USD</span>}
                  </div>

                  <div className="h-px mb-6" style={{ background: `linear-gradient(90deg, ${pkg.color}40, transparent)` }} />

                  <div className="space-y-2.5 mb-7">
                    {pkg.features.map((f) => (
                      <div key={f} className="flex items-start gap-2">
                        <CheckCircle size={13} className="mt-0.5 shrink-0" style={{ color: pkg.color }} />
                        <span className="text-gray-300 text-xs">{f}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="block text-center py-3 rounded-xl text-sm font-bold transition-all hover:opacity-90"
                    style={{
                      background: `linear-gradient(135deg, ${pkg.color}25, ${pkg.color}15)`,
                      color: pkg.color,
                      border: `1px solid ${pkg.color}40`,
                    }}
                  >
                    Book This Booth
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expo Gallery Preview */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Gallery"
            title="What to"
            highlight="Expect"
            subtitle="World-class expo experience inspired by GITEX, CES, and the Dubai Expo."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-14">
            {[
              'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&q=80',
              'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=500&q=80',
              'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=500&q=80',
              'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=500&q=80',
              'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80',
              'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=500&q=80',
            ].map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`relative rounded-2xl overflow-hidden ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                style={{ aspectRatio: i === 0 ? undefined : '4/3', height: i === 0 ? '400px' : undefined }}
              >
                <Image
                  src={src}
                  alt="Expo"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-summit-black/50 to-transparent" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.15) 0%, transparent 70%), #030711' }} />
        <div className="max-w-3xl mx-auto px-4 text-center relative">
          <Building2 size={40} className="text-purple-400 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-5">
            Ready to <span className="gradient-text">Exhibit?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Booth space is limited. Secure your spot before prime locations sell out.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2 text-base" style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}>
            Apply for Exhibition Space
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
