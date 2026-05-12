'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Rocket, TrendingUp, Users, Award, ArrowRight, CheckCircle, Zap, Globe } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import AnimatedCounter from '@/components/AnimatedCounter'

const sectors = ['All', 'Health AI', 'Fintech', 'AgriTech', 'EdTech', 'ClimaTech', 'Gov-Tech', 'Logistics']

const startups = [
  { name: 'HealthAI Africa', sector: 'Health AI', country: 'Ghana', raise: '$2.3M', tagline: 'AI diagnostics for rural clinics', color: '#22d3ee', logo: '🏥' },
  { name: 'FarmBot Kenya', sector: 'AgriTech', country: 'Kenya', raise: '$800K', tagline: 'Precision farming with ML models', color: '#10b981', logo: '🌱' },
  { name: 'PayAI', sector: 'Fintech', country: 'Nigeria', raise: '$5M', tagline: 'AI-powered cross-border payments', color: '#3b82f6', logo: '💳' },
  { name: 'EduMind', sector: 'EdTech', country: 'Rwanda', raise: '$1.2M', tagline: 'Adaptive learning for African students', color: '#8b5cf6', logo: '📚' },
  { name: 'CarbonTrack AI', sector: 'ClimaTech', country: 'South Africa', raise: '$3.5M', tagline: 'Carbon credit verification via satellite AI', color: '#f59e0b', logo: '🌍' },
  { name: 'GovAI Solutions', sector: 'Gov-Tech', country: 'Kenya', raise: '$1.8M', tagline: 'AI-powered public service delivery', color: '#6366f1', logo: '🏛️' },
  { name: 'LogiAI Africa', sector: 'Logistics', country: 'Ethiopia', raise: '$650K', tagline: 'Last-mile delivery optimisation', color: '#ec4899', logo: '🚚' },
  { name: 'DiagnoseMe', sector: 'Health AI', country: 'Tanzania', raise: '$400K', tagline: 'Symptom-to-diagnosis in 60 seconds', color: '#22d3ee', logo: '🩺' },
  { name: 'CropSense', sector: 'AgriTech', country: 'Uganda', raise: '$920K', tagline: 'Crop disease detection via mobile AI', color: '#10b981', logo: '🌾' },
  { name: 'BudgetAI', sector: 'Fintech', country: 'Senegal', raise: '$2.1M', tagline: 'Personal finance AI for Africa', color: '#3b82f6', logo: '💰' },
  { name: 'SkillUp Africa', sector: 'EdTech', country: 'Cameroon', raise: '$750K', tagline: 'AI skills training at 10x scale', color: '#8b5cf6', logo: '🎓' },
  { name: 'CleanGrid AI', sector: 'ClimaTech', country: 'Mozambique', raise: '$4.2M', tagline: 'Smart energy distribution for Africa', color: '#f59e0b', logo: '⚡' },
]

const pitchStages = [
  { round: 'Seed Stage', criteria: 'Pre-Series A startups', prize: '$10,000 Cash Prize + 3 Investor Meetings', color: '#3b82f6' },
  { round: 'Growth Stage', criteria: 'Series A+ startups', prize: '$25,000 Cash Prize + Headline Media Coverage', color: '#8b5cf6' },
  { round: "People's Choice", criteria: 'Community voted winner', prize: 'Summit Partnership + Expo Prime Booth', color: '#f59e0b' },
]

const applicationSteps = [
  { step: '01', title: 'Submit Application', desc: 'Complete the online form with your startup details, problem statement, and AI solution.' },
  { step: '02', title: 'Screening Review', desc: 'Our panel reviews submissions. Shortlisted startups notified within 2 weeks.' },
  { step: '03', title: 'Pitch Training', desc: 'Accepted startups receive 1:1 coaching and pitch preparation support.' },
  { step: '04', title: 'Pitch on Stage', desc: 'Present to 5,000+ delegates, 100+ investors, and live-streamed to the world.' },
]

export default function StartupsPage() {
  const [activeSector, setActiveSector] = useState('All')

  const filtered = startups.filter((s) => activeSector === 'All' || s.sector === activeSector)

  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="hero-bg absolute inset-0" />
        <div className="grid-pattern absolute inset-0 opacity-40" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl animate-float" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
              <Rocket size={12} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Startup Showcase</span>
            </div>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6">
            Africa&apos;s Boldest{' '}
            <span className="gradient-text">AI Startups</span>
            <br />On One Stage
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto">
            200+ African AI startups. Live pitches. Investor matchmaking. $35,000+ in prizes.
            The most watched startup competition on the continent.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <a href="#apply" className="btn-primary inline-flex items-center gap-2" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
              Apply to Pitch <Rocket size={16} />
            </a>
            <Link href="/sponsors" className="btn-outline inline-flex items-center gap-2">
              Investor Registration
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-summit-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: 200, suffix: '+', label: 'Startups Exhibiting', color: '#3b82f6' },
              { value: 100, suffix: '+', label: 'Active Investors', color: '#8b5cf6' },
              { value: 35000, suffix: '+', label: 'USD in Prizes', color: '#f59e0b' },
              { value: 50, suffix: '+', label: 'VC Firms Present', color: '#22d3ee' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold font-display mb-2 tabular-nums" style={{ color: stat.color }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pitch Competition */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Pitch Competition"
            title="The Grand"
            highlight="Pitch Battle"
            subtitle="Africa's most prestigious AI startup pitch competition. Three rounds, three champions, one legendary stage."
          />

          <div className="grid md:grid-cols-3 gap-6 mt-16">
            {pitchStages.map((stage, i) => (
              <motion.div
                key={stage.round}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="glass-card rounded-3xl p-8 card-hover text-center"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: `${stage.color}20` }}
                >
                  <Award size={28} style={{ color: stage.color }} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{stage.round}</h3>
                <p className="text-gray-500 text-sm mb-4">{stage.criteria}</p>
                <div
                  className="py-3 px-4 rounded-xl text-sm font-semibold"
                  style={{ background: `${stage.color}15`, color: stage.color, border: `1px solid ${stage.color}30` }}
                >
                  {stage.prize}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Startups */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader badge="Startup Showcase" title="Featured" highlight="Startups" />

          {/* Sector Filter */}
          <div className="flex gap-2 flex-wrap justify-center mt-10 mb-12">
            {sectors.map((s) => (
              <button
                key={s}
                onClick={() => setActiveSector(s)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeSector === s
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'text-gray-400 glass hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((startup, i) => (
              <motion.div
                key={startup.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-5 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{startup.logo}</span>
                  <div
                    className="px-2 py-0.5 rounded-lg text-[10px] font-bold tracking-wider"
                    style={{ background: `${startup.color}15`, color: startup.color }}
                  >
                    {startup.sector}
                  </div>
                </div>
                <h3 className="text-white font-bold mb-1">{startup.name}</h3>
                <p className="text-gray-500 text-xs mb-3">{startup.tagline}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Globe size={11} className="text-gray-600" />
                    <span className="text-gray-500 text-xs">{startup.country}</span>
                  </div>
                  <span className="text-xs font-bold" style={{ color: startup.color }}>Raised: {startup.raise}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investor Matchmaking */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
                <TrendingUp size={12} className="text-green-400" />
                <span className="text-green-400 text-xs font-semibold tracking-wider uppercase">Investor Matchmaking</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6">
                Meet Africa&apos;s Most{' '}
                <span className="gradient-text">Active Investors</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Our AI-powered matchmaking platform connects startups with the right investors based on
                sector, stage, and strategic fit. 100+ investor meetings scheduled per day.
              </p>
              <div className="space-y-4">
                {[
                  '1:1 curated investor meetings',
                  'Speed investor roundtables (5-min pitches)',
                  'Deal room access for serious discussions',
                  'Investor Q&A fireside sessions',
                  'Post-event warm introduction emails',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-green-400 shrink-0" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="glass-card rounded-3xl p-8">
                <h3 className="text-xl font-bold text-white mb-6 text-center">Investor Firms Attending</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Partech Africa', 'TLcom Capital', 'Vumela Fund', 'Norrsken Africa',
                    'Flourish Ventures', 'Catalyst Fund', 'Kepple Africa', 'Samara Asset Group',
                    'Knife Capital', 'Future Africa', 'Ventures Platform', 'EchoVC',
                  ].map((firm) => (
                    <div key={firm} className="glass rounded-xl px-3 py-2.5 text-gray-300 text-xs font-medium text-center hover:text-white transition-colors">
                      {firm}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section id="apply" className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="Apply Now"
            title="Join the"
            highlight="Startup Showcase"
            subtitle="Applications are open. Limited spots available. Don't miss Africa's biggest startup moment."
          />

          <div className="grid md:grid-cols-4 gap-6 mt-16 mb-16">
            {applicationSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
              >
                {i < applicationSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-px" style={{ background: 'linear-gradient(90deg, rgba(59,130,246,0.3), transparent)' }} />
                )}
                <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center mx-auto mb-5 relative z-10">
                  <span className="text-2xl font-black gradient-text-blue">{step.step}</span>
                </div>
                <h3 className="text-white font-bold mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2 text-base" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
              Apply to the Startup Showcase
              <ArrowRight size={18} />
            </Link>
            <p className="mt-4 text-xs text-gray-600">Application deadline: July 1, 2026 · Results announced July 15, 2026</p>
          </div>
        </div>
      </section>
    </div>
  )
}
