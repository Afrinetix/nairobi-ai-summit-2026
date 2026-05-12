'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Camera, FileText, Download, CheckCircle, Globe, Mic, ArrowRight, Mail } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'

const mediaPartners = [
  { name: 'BBC Africa', type: 'Broadcast', tier: 'Premier' },
  { name: 'CNN Africa', type: 'Broadcast', tier: 'Premier' },
  { name: 'Forbes Africa', type: 'Print/Digital', tier: 'Premier' },
  { name: 'TechCrunch', type: 'Digital', tier: 'Official' },
  { name: 'Quartz Africa', type: 'Digital', tier: 'Official' },
  { name: 'Wired', type: 'Print/Digital', tier: 'Official' },
  { name: 'The East African', type: 'Print/Digital', tier: 'Regional' },
  { name: 'Business Daily', type: 'Print/Digital', tier: 'Regional' },
  { name: 'Techpoint Africa', type: 'Digital', tier: 'Regional' },
  { name: 'Disrupt Africa', type: 'Digital', tier: 'Regional' },
  { name: 'Africa Technology Business Review', type: 'Print', tier: 'Regional' },
  { name: 'Daily Nation Kenya', type: 'Print/Digital', tier: 'Regional' },
]

const pressHighlights = [
  {
    outlet: 'Forbes Africa',
    headline: '"Nairobi AI Summit Set to Become the GITEX of Africa"',
    date: 'March 2026',
    color: '#f59e0b',
  },
  {
    outlet: 'TechCrunch',
    headline: '"Why Every Africa-Focused Investor Should Be in Nairobi This August"',
    date: 'April 2026',
    color: '#3b82f6',
  },
  {
    outlet: 'CNN Africa',
    headline: '"5,000 Delegates. 50 Countries. Africa\'s AI Moment Has Arrived."',
    date: 'April 2026',
    color: '#ec4899',
  },
  {
    outlet: 'Quartz Africa',
    headline: '"The Summit That Could Define Africa\'s Place in the Global AI Race"',
    date: 'May 2026',
    color: '#22d3ee',
  },
]

const mediaKitContents = [
  'Official Summit Logos (PNG, SVG, EPS)',
  'High-Resolution Photography',
  'Speaker Headshots & Bios',
  'Event Brand Guidelines',
  'Fact Sheet & Key Statistics',
  'Press Release Templates',
  'Official Schedule & Program',
  'Organiser Profiles',
]

const mediaAccreditation = [
  { label: 'Media Type', placeholder: 'Broadcast / Print / Digital / Podcast' },
  { label: 'Outlet Name', placeholder: 'Your media outlet name' },
  { label: 'Full Name', placeholder: 'Your full name' },
  { label: 'Job Title', placeholder: 'Editor / Reporter / Producer' },
  { label: 'Email', placeholder: 'press@youroutlet.com' },
  { label: 'Phone', placeholder: '+1 234 567 8900' },
  { label: 'Country', placeholder: 'Your country' },
  { label: 'Audience Reach', placeholder: 'e.g. 500K monthly readers' },
]

export default function MediaPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState<Record<string, string>>({})

  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="hero-bg absolute inset-0" />
        <div className="grid-pattern absolute inset-0 opacity-40" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
              <Camera size={12} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Media Centre</span>
            </div>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold font-display text-white leading-tight mb-6">
            Press & <span className="gradient-text">Media Centre</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto">
            Your resource hub for covering Africa&apos;s most important AI event.
            Accreditation, press kits, media contacts and exclusive content — all in one place.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <a href="#accreditation" className="btn-primary inline-flex items-center gap-2" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
              <Camera size={16} />
              Apply for Press Pass
            </a>
            <button className="btn-outline inline-flex items-center gap-2">
              <Download size={16} />
              Download Media Kit
            </button>
          </motion.div>
        </div>
      </section>

      {/* Press Highlights */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader badge="Press Coverage" title="What the World is" highlight="Saying" />

          <div className="grid sm:grid-cols-2 gap-6 mt-14">
            {pressHighlights.map((item, i) => (
              <motion.div
                key={item.outlet}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-7 card-hover"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold px-3 py-1 rounded-lg" style={{ background: `${item.color}15`, color: item.color }}>
                    {item.outlet}
                  </span>
                  <span className="text-xs text-gray-600">{item.date}</span>
                </div>
                <p className="text-white font-semibold text-lg leading-snug italic">{item.headline}</p>
                <ArrowRight size={16} className="text-gray-600 mt-4" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Partners */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Media Partners" title="Our Media" highlight="Partners" />

          <div className="mt-14 space-y-6">
            {['Premier', 'Official', 'Regional'].map((tier) => (
              <div key={tier}>
                <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4">{tier} Partners</h3>
                <div className="flex flex-wrap gap-3">
                  {mediaPartners.filter((m) => m.tier === tier).map((media) => (
                    <div
                      key={media.name}
                      className="glass-card rounded-xl px-5 py-3 hover:border-blue-500/30 transition-all"
                    >
                      <p className="text-white font-semibold text-sm">{media.name}</p>
                      <p className="text-gray-600 text-[10px]">{media.type}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Kit */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
                <FileText size={12} className="text-purple-400" />
                <span className="text-purple-400 text-xs font-semibold tracking-wider uppercase">Official Media Kit</span>
              </div>
              <h2 className="text-4xl font-bold font-display text-white mb-6">
                Everything You Need to{' '}
                <span className="gradient-text">Cover the Story</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Our comprehensive media kit contains all the assets, facts, and resources you need
                to produce compelling coverage of Africa&apos;s most important tech event.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {mediaKitContents.map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle size={14} className="text-blue-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <button
                className="btn-primary inline-flex items-center gap-2"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
              >
                <Download size={16} />
                Download Full Media Kit (ZIP)
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="space-y-4">
                {[
                  { title: 'Official Press Releases', desc: 'All announcements, speaker reveals, and partnership news.', icon: FileText, color: '#3b82f6' },
                  { title: 'Photography Access', desc: 'High-resolution event photography for accredited press.', icon: Camera, color: '#8b5cf6' },
                  { title: 'Interview Requests', desc: 'Submit requests to interview speakers and organisers.', icon: Mic, color: '#22d3ee' },
                  { title: 'Live Coverage Access', desc: 'Stream access, stage areas, and press gallery priority.', icon: Globe, color: '#f59e0b' },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.title} className="glass-card rounded-2xl p-5 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${item.color}20` }}>
                        <Icon size={18} style={{ color: item.color }} />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                        <p className="text-gray-500 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Press Accreditation Form */}
      <section id="accreditation" className="section-padding relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Press Registration" title="Apply for" highlight="Press Accreditation" subtitle="Accredited media receives complimentary summit access, press area, and media kit." />

          <div className="glass-card rounded-3xl p-8 md:p-12 mt-12">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={32} className="text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Application Received!</h3>
                <p className="text-gray-400">We&apos;ll review your application and respond to {form.Email || 'your email'} within 3 business days.</p>
              </motion.div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-5">
                <p className="text-sm text-gray-500 mb-6 flex items-center gap-2">
                  <Mail size={14} className="text-blue-400" />
                  press@nairobiaisummit.co.ke
                </p>
                <div className="grid sm:grid-cols-2 gap-5">
                  {mediaAccreditation.map((field) => (
                    <div key={field.label}>
                      <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
                      <input
                        type="text"
                        placeholder={field.placeholder}
                        required
                        onChange={(e) => setForm({ ...form, [field.label]: e.target.value })}
                        className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Coverage Plan</label>
                  <textarea rows={3} placeholder="Briefly describe your planned coverage of the summit..."
                    className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all resize-none" />
                </div>
                <button type="submit" className="w-full py-4 rounded-xl font-bold text-white transition-all" style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', boxShadow: '0 0 30px rgba(37,99,235,0.3)' }}>
                  Submit Press Accreditation Application
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
