'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Twitter, Linkedin, Globe, Search, Filter, Mic, Users } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'

const categories = ['All', 'Government', 'Investors', 'Founders', 'Researchers', 'Corporates', 'Keynote']

const speakers = [
  {
    name: 'H.E. Amara Kone',
    title: 'Cabinet Secretary, Ministry of ICT',
    org: 'Government of Kenya',
    country: 'Kenya',
    category: 'Government',
    isKeynote: true,
    bio: 'Leading Kenya\'s national AI strategy and digital transformation agenda.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    color: '#3b82f6',
    tags: ['AI Policy', 'Digital Gov', 'Kenya'],
  },
  {
    name: 'Kwame Asante',
    title: 'CEO & Co-Founder',
    org: 'AfriAI Labs',
    country: 'Ghana',
    category: 'Founders',
    isKeynote: true,
    bio: 'Building Africa\'s largest AI infrastructure platform serving 30+ countries.',
    image: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&q=80',
    color: '#8b5cf6',
    tags: ['AI Infrastructure', 'Startups', 'Pan-Africa'],
  },
  {
    name: 'Sarah Chen',
    title: 'Partner',
    org: 'Sequoia Africa Fund',
    country: 'USA / Kenya',
    category: 'Investors',
    isKeynote: true,
    bio: 'Deploying $500M+ across Africa\'s most promising AI-native startups.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    color: '#22d3ee',
    tags: ['VC', 'Deep Tech', 'AI Investment'],
  },
  {
    name: 'Dr. Femi Okafor',
    title: 'Head of AI Research',
    org: 'MIT AI Lab',
    country: 'Nigeria / USA',
    category: 'Researchers',
    isKeynote: true,
    bio: 'Pioneering NLP research for African languages with 40+ publications.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    color: '#f59e0b',
    tags: ['NLP', 'African AI', 'Research'],
  },
  {
    name: 'Aisha Mohammed',
    title: 'VP, AI & Innovation',
    org: 'Safaricom PLC',
    country: 'Kenya',
    category: 'Corporates',
    isKeynote: false,
    bio: 'Leading enterprise AI adoption across East Africa\'s largest telecom.',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80',
    color: '#10b981',
    tags: ['Telecom AI', 'Enterprise', 'Mobile Tech'],
  },
  {
    name: 'Jean-Pierre Uwimana',
    title: 'Minister of Digital Economy',
    org: 'Government of Rwanda',
    country: 'Rwanda',
    category: 'Government',
    isKeynote: false,
    bio: 'Architecting Rwanda\'s vision for becoming Africa\'s digital services hub by 2030.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    color: '#3b82f6',
    tags: ['AI Policy', 'e-Government', 'Rwanda'],
  },
  {
    name: 'Priya Sharma',
    title: 'Managing Director',
    org: 'Google Africa',
    country: 'India / Kenya',
    category: 'Corporates',
    isKeynote: false,
    bio: 'Driving Google\'s $1B Africa investment strategy in AI and cloud infrastructure.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80',
    color: '#8b5cf6',
    tags: ['Big Tech', 'Cloud AI', 'Investment'],
  },
  {
    name: 'David Osei',
    title: 'Founder & CEO',
    org: 'HealthAI Africa',
    country: 'Ghana',
    category: 'Founders',
    isKeynote: false,
    bio: 'Using AI to deliver healthcare diagnostics to 20M+ underserved Africans.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    color: '#22d3ee',
    tags: ['Health AI', 'Impact', 'Startups'],
  },
  {
    name: 'Dr. Amina Diallo',
    title: 'Chief AI Officer',
    org: 'African Union Commission',
    country: 'Senegal',
    category: 'Government',
    isKeynote: false,
    bio: 'Coordinating the continent-wide AI strategy across all 54 AU member states.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&q=80',
    color: '#f59e0b',
    tags: ['Continental AI', 'Policy', 'AU'],
  },
  {
    name: 'Marcus Thompson',
    title: 'General Partner',
    org: 'Partech Africa',
    country: 'France / Nigeria',
    category: 'Investors',
    isKeynote: false,
    bio: 'Leading investor in Africa\'s fastest-growing AI-native companies.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    color: '#ec4899',
    tags: ['VC', 'Growth Stage', 'Pan-Africa'],
  },
  {
    name: 'Dr. Zainab Al-Rashid',
    title: 'Professor of AI Ethics',
    org: 'University of Nairobi',
    country: 'Kenya',
    category: 'Researchers',
    isKeynote: false,
    bio: 'Africa\'s leading voice on responsible AI, ethics, and algorithmic fairness.',
    image: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&q=80',
    color: '#10b981',
    tags: ['AI Ethics', 'Academia', 'Governance'],
  },
  {
    name: 'Ibrahim Jallow',
    title: 'CTO',
    org: 'Wave Mobile Money',
    country: 'Senegal',
    category: 'Founders',
    isKeynote: false,
    bio: 'Building the financial infrastructure for Africa\'s next billion users.',
    image: 'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=400&q=80',
    color: '#3b82f6',
    tags: ['Fintech', 'Mobile Money', 'Scale'],
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function SpeakersPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = speakers.filter((s) => {
    const matchesCategory =
      activeFilter === 'All' ||
      s.category === activeFilter ||
      (activeFilter === 'Keynote' && s.isKeynote)
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.org.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.country.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const keynoteSpeakers = speakers.filter((s) => s.isKeynote)

  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="hero-bg absolute inset-0" />
        <div className="grid-pattern absolute inset-0 opacity-40" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl animate-float" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8"
          >
            <Mic size={12} className="text-blue-400" />
            <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">World-Class Lineup</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6"
          >
            150+ <span className="gradient-text">Visionaries</span>
            <br />One Stage
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Government leaders, tech founders, investors, researchers and corporate executives
            from across Africa and the world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-3 gap-4 max-w-sm mx-auto mt-12"
          >
            {[
              { value: '150+', label: 'Speakers' },
              { value: '50+', label: 'Countries' },
              { value: '20+', label: 'Tracks' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                <div className="text-2xl font-bold gradient-text-blue">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Keynotes */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="Featured Keynotes"
            title="Headlining"
            highlight="Speakers"
            subtitle="The boldest voices in AI. Shaping the most important conversation of our generation."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {keynoteSpeakers.map((speaker, i) => (
              <motion.div
                key={speaker.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="relative group cursor-pointer"
              >
                <div
                  className="rounded-3xl overflow-hidden relative"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {/* Keynote badge */}
                  <div
                    className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase"
                    style={{ background: `${speaker.color}30`, color: speaker.color, border: `1px solid ${speaker.color}40` }}
                  >
                    Keynote
                  </div>

                  <div className="aspect-[4/3] relative">
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(to top, rgba(10,10,26,1) 0%, rgba(10,10,26,0.3) 60%, transparent 100%)` }}
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-white font-bold text-lg mb-1">{speaker.name}</h3>
                    <p className="text-sm font-medium mb-1" style={{ color: speaker.color }}>{speaker.title}</p>
                    <p className="text-gray-500 text-xs mb-3">{speaker.org} · {speaker.country}</p>
                    <p className="text-gray-400 text-xs leading-relaxed mb-4">{speaker.bio}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {speaker.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md text-[10px] font-medium"
                          style={{ background: `${speaker.color}15`, color: speaker.color }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Glow on hover */}
                  <div
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{ boxShadow: `inset 0 0 0 1px ${speaker.color}40` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Speakers with filter */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Full Lineup"
            title="All"
            highlight="Speakers"
          />

          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mt-12 mb-10">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search speakers, organisations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Filter size={14} className="text-gray-500" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeFilter === cat
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : 'text-gray-400 hover:text-white glass hover:border-white/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Speaker Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter + searchQuery}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {filtered.map((speaker, i) => (
                <motion.div
                  key={speaker.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-2xl p-5 cursor-pointer group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden ring-1 ring-white/10 group-hover:ring-blue-500/30 transition-all shrink-0">
                      <Image
                        src={speaker.image}
                        alt={speaker.name}
                        width={56}
                        height={56}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-white font-semibold text-sm truncate">{speaker.name}</h3>
                      <p className="text-xs mt-0.5 truncate" style={{ color: speaker.color }}>{speaker.title}</p>
                      <p className="text-gray-500 text-xs truncate">{speaker.org}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className="px-2 py-0.5 rounded-lg text-[10px] font-bold tracking-wider uppercase"
                      style={{ background: `${speaker.color}15`, color: speaker.color }}
                    >
                      {speaker.category}
                    </span>
                    {speaker.isKeynote && (
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-yellow-500/15 text-yellow-400">
                        Keynote
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No speakers found for &ldquo;{searchQuery}&rdquo;</p>
            </div>
          )}
        </div>
      </section>

      {/* Speak CTA */}
      <section className="py-24 bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <Users size={40} className="text-blue-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
            Want to <span className="gradient-text">Speak?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            We welcome applications from practitioners, policymakers, and innovators driving Africa&apos;s
            AI agenda. Speakers receive complimentary summit access.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
            Submit Speaker Application
          </Link>
        </div>
      </section>
    </div>
  )
}
