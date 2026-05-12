'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Globe, Users, Rocket, TrendingUp, Mic, Award, CheckCircle, ChevronDown, MapPin, Zap, Building2 } from 'lucide-react'
import AnimatedCounter from '@/components/AnimatedCounter'
import SectionHeader from '@/components/SectionHeader'
import { useState } from 'react'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const stats = [
  { value: 5000, suffix: '+', label: 'Delegates', desc: 'From across Africa and the world', icon: Users, color: '#3b82f6' },
  { value: 50, suffix: '+', label: 'Countries', desc: 'Represented at the summit', icon: Globe, color: '#8b5cf6' },
  { value: 200, suffix: '+', label: 'Startups', desc: 'Showcasing innovations', icon: Rocket, color: '#22d3ee' },
  { value: 100, suffix: '+', label: 'Investors', desc: 'Actively seeking deals', icon: TrendingUp, color: '#f59e0b' },
  { value: 150, suffix: '+', label: 'Speakers', desc: 'World-class presenters', icon: Mic, color: '#ec4899' },
  { value: 50, suffix: '+', label: 'Media Partners', desc: 'Pan-African & global press', icon: Award, color: '#10b981' },
]

const pillars = [
  {
    title: 'AI for Business',
    desc: 'Helping enterprises across Africa adopt, scale, and lead with artificial intelligence in a rapidly changing global economy.',
    icon: Building2,
    color: '#3b82f6',
  },
  {
    title: 'AI for Workforce',
    desc: 'Reskilling Africa\'s workforce for an AI-powered future — from developers to policymakers, educators to entrepreneurs.',
    icon: Users,
    color: '#8b5cf6',
  },
  {
    title: 'AI for Governance',
    desc: 'Empowering governments with the frameworks, tools, and partnerships needed to govern AI responsibly and inclusively.',
    icon: Globe,
    color: '#22d3ee',
  },
]

const nairobiReasons = [
  'Home to 4,200+ registered tech startups',
  'Fastest growing tech hub in Sub-Saharan Africa',
  'Hub for mobile money innovation — birthplace of M-Pesa',
  'Growing pool of 85,000+ software developers',
  'Strategic gateway to East, Central, and Southern Africa',
  'Direct air links to 100+ global destinations',
  'Preferred HQ for Google, Microsoft, IBM, Oracle in Africa',
  'Africa\'s top destination for VC investment in tech',
]

const faqs = [
  {
    q: 'Who should attend the Nairobi AI Summit 2026?',
    a: 'The summit is designed for AI practitioners, government officials, investors, startup founders, corporate executives, researchers, students, and anyone building or shaping Africa\'s digital future. If AI matters to your work, this is your event.',
  },
  {
    q: 'When and where is the summit taking place?',
    a: 'August 6–8, 2026 at BBS Mall, Westlands, Nairobi, Kenya. Doors open at 8:00 AM EAT on Day 1.',
  },
  {
    q: 'How can I become a speaker?',
    a: 'Speaker applications are reviewed by our programming committee. Visit the Speakers page and submit your speaker proposal. Selected speakers receive complimentary summit access.',
  },
  {
    q: 'Are there virtual attendance options?',
    a: 'Yes. We offer a live-stream access pass for delegates who cannot attend in person. Virtual attendees can watch all keynotes and select sessions in real time.',
  },
  {
    q: 'How do I become a sponsor or partner?',
    a: 'Visit our Sponsors page or email partner@nairobiaisummit.co.ke. Our partnership team will schedule a call to discuss tailored packages that meet your strategic objectives.',
  },
  {
    q: 'What is the refund policy for tickets?',
    a: 'Tickets are fully refundable up to 30 days before the event. Within 30 days, tickets are transferable but non-refundable. Contact support@nairobiaisummit.co.ke for assistance.',
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="glass-card rounded-2xl overflow-hidden cursor-pointer"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between p-6">
        <h3 className="text-white font-semibold pr-6 text-sm md:text-base">{q}</h3>
        <ChevronDown
          size={18}
          className={`text-gray-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </div>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-6 text-gray-400 text-sm leading-relaxed">{a}</p>
      </motion.div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="hero-bg absolute inset-0" />
        <div className="grid-pattern absolute inset-0 opacity-50" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl animate-float-delayed" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
              <Zap size={12} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">About the Summit</span>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6">
              Africa&apos;s AI{' '}
              <span className="gradient-text">Convergence</span>
              {' '}Moment
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
              The Nairobi AI Summit & Expo 2026 is not just a conference.
              It is the defining moment where Africa collectively decides who shapes its AI future — and how.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Our Vision</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6">
                A Prosperous, AI-Powered{' '}
                <span className="gradient-text">Africa by 2030</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                We envision an Africa where artificial intelligence amplifies human potential,
                bridges inequality, powers economic growth, and enables governments to serve citizens
                with unprecedented efficiency and transparency.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                The Nairobi AI Summit is the annual convening point where that vision becomes strategy —
                and strategy becomes action.
              </p>

              <div className="space-y-4">
                {[
                  'Bridge Africa\'s AI talent and investment gap',
                  'Build cross-border AI policy frameworks',
                  'Accelerate AI startup growth and funding',
                  'Drive enterprise AI adoption across sectors',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-blue-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300 text-sm">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <div className="glass-card rounded-3xl p-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
                  <span className="text-purple-400 text-xs font-semibold tracking-wider uppercase">Our Mission</span>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  To create Africa&apos;s most trusted, inclusive, and impactful AI platform — connecting
                  the people, capital, and ideas needed to build a prosperous, technology-powered continent.
                </p>
              </div>

              <div className="glass-card rounded-3xl p-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
                  <span className="text-cyan-400 text-xs font-semibold tracking-wider uppercase">Summit Theme 2026</span>
                </div>
                <p className="text-2xl font-bold font-display text-white leading-tight">
                  &ldquo;AI at Scale: Powering Africa&apos;s Workforce, Business &amp; Governance&rdquo;
                </p>
              </div>

              <div
                className="rounded-3xl p-8 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(124,58,237,0.15) 100%)', border: '1px solid rgba(59,130,246,0.2)' }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <MapPin size={18} className="text-blue-400" />
                  <span className="text-blue-400 font-semibold">August 6–8, 2026</span>
                </div>
                <p className="text-white font-bold text-xl">BBS Mall, Westlands, Nairobi</p>
                <p className="text-gray-400 text-sm mt-1">East Africa&apos;s Premier Business Address</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Summit Pillars"
            title="Three Transformative"
            highlight="Dimensions"
            subtitle="Every session, keynote, and workshop at the summit is anchored in one of three transformative pillars."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 mt-16"
          >
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon
              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeInUp}
                  className="relative glass-card rounded-3xl p-8 overflow-hidden group card-hover"
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{ background: `linear-gradient(90deg, ${pillar.color}, transparent)` }}
                  />
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                    style={{ background: `${pillar.color}20` }}
                  >
                    <Icon size={26} style={{ color: pillar.color }} />
                  </div>
                  <div
                    className="text-5xl font-black font-display mb-4 opacity-10"
                    style={{ color: pillar.color }}
                  >
                    0{i + 1}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{pillar.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{pillar.desc}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Expected Impact Stats */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/8 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="Expected Impact"
            title="The Scale of"
            highlight="2026"
            subtitle="Built on real momentum. Delivering continental impact."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-16"
          >
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  variants={fadeInUp}
                  className="glass-card rounded-2xl p-8 text-center group card-hover"
                >
                  <div
                    className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{ background: `${stat.color}20` }}
                  >
                    <Icon size={22} style={{ color: stat.color }} />
                  </div>
                  <div
                    className="text-4xl md:text-5xl font-bold font-display mb-2 tabular-nums"
                    style={{ color: stat.color }}
                  >
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-white font-semibold mb-1">{stat.label}</div>
                  <div className="text-gray-500 text-xs">{stat.desc}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Why Nairobi */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                <MapPin size={12} className="text-emerald-400" />
                <span className="text-emerald-400 text-xs font-semibold tracking-wider uppercase">Why Nairobi</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6">
                Africa&apos;s{' '}
                <span className="gradient-text">Silicon Savannah</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Nairobi has earned its place as Africa&apos;s undisputed technology capital.
                Home to the continent&apos;s most vibrant startup ecosystem, world-class connectivity,
                and a young, ambitious workforce ready to build the future.
              </p>

              <div className="space-y-3">
                {nairobiReasons.map((reason) => (
                  <div key={reason} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-gray-300 text-sm">{reason}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden aspect-[4/5]">
                <Image
                  src="https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=600&q=80"
                  alt="Nairobi Skyline"
                  width={600}
                  height={750}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-summit-black/70 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <p className="text-white font-bold text-xl">Silicon Savannah</p>
                  <p className="text-gray-300 text-sm">Nairobi, Kenya · Africa&apos;s Tech Capital</p>
                </div>
              </div>

              {/* Floating stat */}
              <div
                className="absolute -top-6 -right-6 glass rounded-2xl p-5 shadow-2xl"
              >
                <p className="text-3xl font-bold gradient-text">#1</p>
                <p className="text-xs text-gray-400">AI Hub in Africa</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="FAQ"
            title="Common"
            highlight="Questions"
            subtitle="Everything you need to know about the Nairobi AI Summit 2026."
          />

          <div className="mt-12 space-y-3">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4">Still have questions?</p>
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
