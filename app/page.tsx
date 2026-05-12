'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight, Play, Globe, Users, Building2, TrendingUp,
  Mic, Lightbulb, Network, Award, ChevronRight, Calendar,
  MapPin, Ticket, Star, Rocket
} from 'lucide-react'
import CountdownTimer from '@/components/CountdownTimer'
import AnimatedCounter from '@/components/AnimatedCounter'
import SectionHeader from '@/components/SectionHeader'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
}

const stats = [
  { value: 5000, suffix: '+', label: 'Delegates', icon: Users, color: 'blue' },
  { value: 50, suffix: '+', label: 'Countries', icon: Globe, color: 'purple' },
  { value: 150, suffix: '+', label: 'Speakers', icon: Mic, color: 'cyan' },
  { value: 200, suffix: '+', label: 'Startups', icon: Rocket, color: 'gold' },
  { value: 100, suffix: '+', label: 'Investors', icon: TrendingUp, color: 'blue' },
  { value: 50, suffix: '+', label: 'Media Partners', icon: Star, color: 'purple' },
]

const speakers = [
  {
    name: 'Dr. Amara Kone',
    title: 'Minister of Digital Economy',
    country: 'Kenya',
    category: 'Government',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    color: 'blue',
  },
  {
    name: 'Kwame Asante',
    title: 'CEO & Co-Founder',
    country: 'Ghana',
    category: 'Startup',
    image: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&q=80',
    color: 'purple',
  },
  {
    name: 'Sarah Chen',
    title: 'Partner, Sequoia Africa',
    country: 'USA / Kenya',
    category: 'Investor',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    color: 'cyan',
  },
  {
    name: 'Dr. Femi Okafor',
    title: 'Head of AI Research',
    country: 'Nigeria',
    category: 'Researcher',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    color: 'gold',
  },
]

const whyAttend = [
  {
    icon: Globe,
    title: 'Continental Impact',
    desc: 'Connect with decision-makers shaping Africa\'s digital transformation across all 54 nations.',
    color: 'blue',
  },
  {
    icon: TrendingUp,
    title: 'Investment Access',
    desc: 'Direct access to $500M+ in capital from leading African and global venture firms.',
    color: 'purple',
  },
  {
    icon: Building2,
    title: 'Government Partnerships',
    desc: 'Engage with ministers, regulators, and policy leaders driving AI governance in Africa.',
    color: 'cyan',
  },
  {
    icon: Network,
    title: 'Elite Networking',
    desc: '72+ hours of curated matchmaking, roundtables, and exclusive VIP networking events.',
    color: 'gold',
  },
  {
    icon: Lightbulb,
    title: 'Cutting-Edge Insights',
    desc: '20+ tracks covering AI, fintech, health-tech, agri-AI, and governance innovation.',
    color: 'blue',
  },
  {
    icon: Award,
    title: 'Africa AI Awards',
    desc: 'Celebrating Africa\'s most innovative AI companies, researchers, and government initiatives.',
    color: 'purple',
  },
]

const tracks = [
  { name: 'AI & Machine Learning', sessions: 24, color: 'from-blue-500 to-blue-700' },
  { name: 'Fintech & Financial AI', sessions: 18, color: 'from-purple-500 to-purple-700' },
  { name: 'Health-Tech & AI', sessions: 15, color: 'from-cyan-500 to-cyan-700' },
  { name: 'Government & Policy', sessions: 12, color: 'from-emerald-500 to-emerald-700' },
  { name: 'Agri-AI & ClimaTech', sessions: 10, color: 'from-orange-500 to-orange-700' },
  { name: 'Startup Pitch Stage', sessions: 30, color: 'from-pink-500 to-pink-700' },
]

const sponsors = [
  'Microsoft', 'Google', 'IBM', 'Oracle', 'Safaricom', 'MTN',
  'Equity Bank', 'Mastercard', 'Meta', 'Amazon AWS',
]

const mediaLogos = [
  'TechCrunch', 'Forbes Africa', 'BBC Africa', 'CNN Africa', 'Wired', 'Quartz Africa',
]

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <div className="overflow-x-hidden">
      {/* ============== HERO ============== */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <div className="hero-bg absolute inset-0" />
          <div className="grid-pattern absolute inset-0 opacity-60" />

          {/* Floating orbs */}
          <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-3xl animate-float" />
          <div className="absolute top-1/3 -right-24 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-cyan-600/10 rounded-full blur-3xl animate-float-slow" />

          {/* Geometric accents */}
          <div
            className="absolute top-20 right-1/4 w-px h-32 opacity-20"
            style={{ background: 'linear-gradient(to bottom, transparent, #3b82f6, transparent)' }}
          />
          <div
            className="absolute bottom-32 left-1/4 w-px h-24 opacity-20"
            style={{ background: 'linear-gradient(to bottom, transparent, #8b5cf6, transparent)' }}
          />

          {/* Dot grid accent */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(59,130,246,0.3) 1px, transparent 1px)',
              backgroundSize: '80px 80px',
              maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
            }}
          />
        </motion.div>

        {/* Hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pt-24 pb-16"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-3 mb-8"
          >
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
              style={{
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.3)',
                boxShadow: '0 0 20px rgba(59,130,246,0.15)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-blue-300">August 6–8, 2026</span>
              <span className="text-blue-500">·</span>
              <span className="text-blue-300">BBS Mall, Nairobi, Kenya</span>
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-display text-white leading-[1.05] tracking-tight mb-6">
              Africa&apos;s Most{' '}
              <br className="hidden sm:block" />
              <span
                className="gradient-text"
                style={{
                  background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 45%, #22d3ee 90%)',
                  backgroundSize: '300% 300%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  animation: 'gradientX 5s ease infinite',
                }}
              >
                Influential AI
              </span>
              <br className="hidden sm:block" />
              & Innovation Platform
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-10"
          >
            Where{' '}
            <span className="text-white font-medium">governments</span>,{' '}
            <span className="text-white font-medium">investors</span>,{' '}
            <span className="text-white font-medium">startups</span>, corporates and innovators
            shape Africa&apos;s AI future.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              href="/tickets"
              className="group relative inline-flex items-center gap-2.5 px-8 py-4 text-base font-semibold text-white rounded-xl overflow-hidden transition-all"
              style={{
                background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                boxShadow: '0 0 40px rgba(37,99,235,0.4), 0 8px 32px rgba(0,0,0,0.3)',
              }}
            >
              <Ticket size={18} />
              <span>Buy Tickets</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/sponsors"
              className="group inline-flex items-center gap-2.5 px-8 py-4 text-base font-semibold text-white rounded-xl transition-all"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.15)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <Building2 size={18} />
              <span>Become Sponsor</span>
            </Link>

            <Link
              href="/expo"
              className="group inline-flex items-center gap-2.5 px-8 py-4 text-base font-semibold text-gray-300 hover:text-white rounded-xl transition-all hover:bg-white/5"
            >
              <ArrowRight size={18} />
              <span>Exhibit With Us</span>
            </Link>
          </motion.div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
          >
            <CountdownTimer />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-600 tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-blue-500/60 to-transparent animate-pulse" />
        </motion.div>
      </section>

      {/* ============== THEME BANNER ============== */}
      <section
        className="relative py-8 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(124,58,237,0.15) 100%)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-blue-400 tracking-widest uppercase font-semibold mb-2">Summit Theme 2026</p>
          <h2 className="text-2xl md:text-3xl font-bold font-display text-white">
            &ldquo;AI at Scale: Powering Africa&apos;s Workforce, Business &amp; Governance&rdquo;
          </h2>
        </div>
      </section>

      {/* ============== STATS ============== */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="By The Numbers"
            title="The Scale of"
            highlight="Africa's Premier AI Event"
            subtitle="Building on the momentum of Africa's growing tech ecosystem, the Nairobi AI Summit 2026 will be the largest gathering of AI minds on the continent."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-16"
          >
            {stats.map((stat) => {
              const Icon = stat.icon
              const colorMap: Record<string, string> = {
                blue: 'rgba(59,130,246,0.15)',
                purple: 'rgba(139,92,246,0.15)',
                cyan: 'rgba(34,211,238,0.15)',
                gold: 'rgba(245,158,11,0.15)',
              }
              const textColorMap: Record<string, string> = {
                blue: '#60a5fa',
                purple: '#a78bfa',
                cyan: '#67e8f9',
                gold: '#fbbf24',
              }

              return (
                <motion.div
                  key={stat.label}
                  variants={fadeInUp}
                  className="glass-card rounded-2xl p-6 text-center card-hover group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-4 transition-all group-hover:scale-110"
                    style={{ background: colorMap[stat.color] }}
                  >
                    <Icon size={18} style={{ color: textColorMap[stat.color] }} />
                  </div>
                  <div
                    className="text-3xl md:text-4xl font-bold font-display mb-1 tabular-nums"
                    style={{ color: textColorMap[stat.color] }}
                  >
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ============== FEATURED SPEAKERS ============== */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="World-Class Lineup"
            title="Featured"
            highlight="Keynote Speakers"
            subtitle="Hear from the world's foremost AI leaders, government officials, investors and innovators driving Africa's tech renaissance."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          >
            {speakers.map((speaker) => {
              const colorClass: Record<string, string> = {
                blue: 'rgba(59,130,246,0.25)',
                purple: 'rgba(139,92,246,0.25)',
                cyan: 'rgba(34,211,238,0.25)',
                gold: 'rgba(245,158,11,0.25)',
              }
              const textColor: Record<string, string> = {
                blue: '#60a5fa',
                purple: '#a78bfa',
                cyan: '#67e8f9',
                gold: '#fbbf24',
              }

              return (
                <motion.div
                  key={speaker.name}
                  variants={fadeInUp}
                  whileHover={{ y: -8 }}
                  className="glass-card rounded-3xl p-6 text-center cursor-pointer group overflow-hidden relative"
                >
                  {/* Glow bg */}
                  <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity -z-0"
                    style={{ background: colorClass[speaker.color] }}
                  />

                  <div className="relative z-10">
                    <div
                      className="w-20 h-20 rounded-2xl mx-auto mb-4 overflow-hidden transition-all group-hover:scale-105"
                      style={{ boxShadow: `0 0 0 2px ${colorClass[speaker.color]}` }}
                    >
                      <Image
                        src={speaker.image}
                        alt={speaker.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div
                      className="inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase mb-3"
                      style={{ background: colorClass[speaker.color], color: textColor[speaker.color] }}
                    >
                      {speaker.category}
                    </div>
                    <h3 className="text-base font-bold text-white mb-1">{speaker.name}</h3>
                    <p className="text-xs text-gray-400 mb-1">{speaker.title}</p>
                    <p className="text-xs" style={{ color: textColor[speaker.color] }}>{speaker.country}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          <div className="text-center mt-12">
            <Link href="/speakers" className="btn-outline inline-flex items-center gap-2">
              View All Speakers <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============== VIDEO / CINEMATIC SECTION ============== */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #0a0a2a 0%, #050520 50%, #0a0a1a 100%)',
          }}
        />
        <div className="grid-pattern absolute inset-0 opacity-30" />

        {/* Large background text */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
          <span className="text-[200px] font-black font-display text-white whitespace-nowrap">2026</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-cyan-400 text-xs font-semibold tracking-wider uppercase">The Experience</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6">
                Three Days of{' '}
                <span className="gradient-text">Unparalleled</span>{' '}
                Innovation
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Immerse yourself in three transformative days of keynote addresses, deep-dive workshops,
                live startup pitches, expo floor exploration, investor roundtables, and exclusive
                networking receptions.
              </p>

              <div className="space-y-4 mb-10">
                {[
                  { day: 'Day 1', title: 'AI Foundations & Policy', desc: 'Government dialogues, regulation frameworks, and continental AI roadmaps.' },
                  { day: 'Day 2', title: 'Innovation & Investment', desc: 'Startup pitches, VC panels, product launches, and live demos.' },
                  { day: 'Day 3', title: 'Scale & Future', desc: 'Enterprise AI, talent development, and Africa AI Awards Gala.' },
                ].map((item) => (
                  <div key={item.day} className="flex gap-4">
                    <div
                      className="w-16 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                      style={{ background: 'rgba(59,130,246,0.15)', color: '#60a5fa' }}
                    >
                      {item.day}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-0.5">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/about" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors font-semibold">
                Learn More <ChevronRight size={16} />
              </Link>
            </motion.div>

            {/* Cinematic video placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-video">
                <Image
                  src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
                  alt="Summit Experience"
                  width={800}
                  height={450}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-summit-black/80 via-transparent to-transparent" />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.2) 0%, transparent 60%)' }}
                />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-18 h-18 w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.15)',
                      backdropFilter: 'blur(10px)',
                      border: '2px solid rgba(255,255,255,0.3)',
                      boxShadow: '0 0 40px rgba(59,130,246,0.4)',
                    }}
                  >
                    <Play size={26} className="text-white ml-1" fill="white" />
                  </motion.button>
                </div>

                <div className="absolute bottom-6 left-6">
                  <p className="text-white font-bold text-lg">Nairobi AI Summit 2026</p>
                  <p className="text-gray-300 text-sm">Official Highlight Reel</p>
                </div>
              </div>

              {/* Floating stat cards */}
              <div
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-2xl"
              >
                <p className="text-3xl font-bold gradient-text-blue">3</p>
                <p className="text-xs text-gray-400">Power Days</p>
              </div>
              <div
                className="absolute -top-6 -right-6 glass rounded-2xl p-4 shadow-2xl"
              >
                <p className="text-3xl font-bold text-purple-400">20+</p>
                <p className="text-xs text-gray-400">Event Tracks</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============== WHY ATTEND ============== */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader
            badge="Why Attend"
            title="Why Nairobi AI Summit Is"
            highlight="Different"
            subtitle="This is not a typical conference. It's the defining platform where Africa's AI future is decided — deal by deal, policy by policy, startup by startup."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
          >
            {whyAttend.map((item) => {
              const Icon = item.icon
              const colorMap: Record<string, string> = {
                blue: '#3b82f6',
                purple: '#8b5cf6',
                cyan: '#22d3ee',
                gold: '#f59e0b',
              }

              return (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className="glass-card rounded-2xl p-8 group card-hover"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                    style={{ background: `${colorMap[item.color]}20` }}
                  >
                    <Icon size={22} style={{ color: colorMap[item.color] }} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ============== SESSION TRACKS ============== */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Program"
            title="20+ Tracks."
            highlight="Zero Filler."
            subtitle="Curated programming designed for decision-makers, not passive observers."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-14">
            {tracks.map((track, i) => (
              <motion.div
                key={track.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative glass-card rounded-2xl p-6 overflow-hidden group card-hover cursor-pointer"
              >
                <div className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${track.color}`} />
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-semibold">{track.name}</h3>
                  <span className={`text-sm font-bold bg-gradient-to-r ${track.color} bg-clip-text text-transparent`}>
                    {track.sessions} sessions
                  </span>
                </div>
                <ChevronRight
                  size={16}
                  className="text-gray-600 group-hover:text-gray-400 mt-3 group-hover:translate-x-1 transition-all"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== EXPO PREVIEW ============== */}
      <section className="relative overflow-hidden py-24">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, #030711 0%, #0a0a1a 50%, #030711 100%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Expo image grid */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-48">
                  <Image
                    src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=400&q=80"
                    alt="Expo"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-32">
                  <Image
                    src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80"
                    alt="Speaker"
                    width={400}
                    height={200}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-2xl overflow-hidden h-32">
                  <Image
                    src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&q=80"
                    alt="Startup"
                    width={400}
                    height={200}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-48">
                  <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80"
                    alt="Networking"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                <span className="text-purple-400 text-xs font-semibold tracking-wider uppercase">Expo & Exhibition</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6">
                The Continent&apos;s Most{' '}
                <span className="gradient-text">Prestigious</span>{' '}
                AI Expo Floor
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                300+ exhibitors. Live demos. Product launches. One epic floor where Africa&apos;s
                innovation ecosystem converges. From global tech giants to local AI champions — all under one roof.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-10">
                {[
                  { value: '300+', label: 'Exhibitors' },
                  { value: '50K+', label: 'Sq. Feet' },
                  { value: '15+', label: 'Pavilions' },
                  { value: '48hrs', label: 'Live Access' },
                ].map((stat) => (
                  <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold gradient-text-blue">{stat.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              <Link href="/expo" className="btn-primary inline-flex items-center gap-2">
                Explore Expo Opportunities <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============== SPONSORS TICKER ============== */}
      <section
        className="py-12 overflow-hidden relative"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="mb-6 text-center">
          <p className="text-xs text-gray-600 tracking-widest uppercase">Confirmed Sponsors & Partners</p>
        </div>
        <div className="relative">
          <div className="flex animate-ticker whitespace-nowrap">
            {[...sponsors, ...sponsors].map((sponsor, i) => (
              <div
                key={`${sponsor}-${i}`}
                className="inline-flex items-center mx-8 text-gray-500 hover:text-gray-300 transition-colors font-semibold text-base tracking-wide flex-shrink-0"
              >
                <span className="mr-8">{sponsor}</span>
                <span className="text-gray-700">·</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== VENUE ============== */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-10 md:p-16">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-yellow-500/20 mb-6">
                  <MapPin size={12} className="text-yellow-400" />
                  <span className="text-yellow-400 text-xs font-semibold tracking-wider uppercase">Venue</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
                  BBS Mall, Nairobi
                </h2>
                <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                  Nestled in the heart of Westlands — Nairobi&apos;s premier business district — BBS Mall
                  offers world-class facilities for Africa&apos;s most prestigious AI Summit.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    'World-class conference halls & breakout rooms',
                    'Premium expo floor spanning 50,000+ sq. feet',
                    'High-speed connectivity throughout',
                    'VIP lounges & exclusive networking areas',
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                        <div className="w-2 h-2 rounded-full bg-blue-400" />
                      </div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <Calendar size={16} className="text-blue-400" />
                  <span>August 6–8, 2026</span>
                  <span className="text-gray-600">·</span>
                  <MapPin size={16} className="text-blue-400" />
                  <span>Westlands, Nairobi, Kenya</span>
                </div>
              </div>

              <div className="relative h-64 lg:h-auto">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                  alt="BBS Mall, Nairobi"
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(90deg, rgba(15,16,37,0.9) 0%, transparent 60%)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============== MEDIA PARTNERS ============== */}
      <section className="py-16 bg-summit-dark relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-600 tracking-widest uppercase mb-8">Media Partners & Press</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {mediaLogos.map((media) => (
              <div
                key={media}
                className="px-6 py-3 glass rounded-xl text-gray-500 hover:text-gray-300 font-semibold text-sm tracking-wide transition-all hover:border-white/20"
              >
                {media}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== CTA ============== */}
      <section className="py-32 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(37,99,235,0.15) 0%, rgba(124,58,237,0.1) 40%, transparent 70%), #030711',
          }}
        />
        <div className="grid-pattern absolute inset-0 opacity-30" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-blue-400 text-sm font-semibold">Early Bird Tickets Available Now</span>
            </div>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6">
              Your Seat at{' '}
              <span className="gradient-text">Africa&apos;s Future</span>
              {' '}Awaits
            </h2>

            <p className="text-xl text-gray-400 mb-12 leading-relaxed">
              Join the leaders, builders, and investors who are refusing to wait for the future —
              they&apos;re building it. Register today before tickets sell out.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/tickets"
                className="group inline-flex items-center gap-3 px-10 py-5 text-lg font-bold text-white rounded-2xl transition-all"
                style={{
                  background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                  boxShadow: '0 0 60px rgba(37,99,235,0.4), 0 20px 40px rgba(0,0,0,0.3)',
                }}
              >
                <Ticket size={20} />
                Register Now — From KES 1,200
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/sponsors" className="btn-outline inline-flex items-center gap-2 text-lg px-8 py-4">
                Partner With Us
              </Link>
            </div>

            <p className="mt-8 text-sm text-gray-600">
              Full Summit Pass from KES 2,500 · Limited seats available · August 6–8, 2026
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
