'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageSquare, CheckCircle, ArrowRight, Twitter, Linkedin, Instagram, Facebook, Youtube } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'

const contactMethods = [
  {
    icon: Mail,
    title: 'General Enquiries',
    value: 'info@nairobiaisummit.co.ke',
    href: 'mailto:info@nairobiaisummit.co.ke',
    color: '#3b82f6',
  },
  {
    icon: Mail,
    title: 'Sponsorship & Partnerships',
    value: 'partner@nairobiaisummit.co.ke',
    href: 'mailto:partner@nairobiaisummit.co.ke',
    color: '#8b5cf6',
  },
  {
    icon: Mail,
    title: 'Press & Media',
    value: 'press@nairobiaisummit.co.ke',
    href: 'mailto:press@nairobiaisummit.co.ke',
    color: '#22d3ee',
  },
  {
    icon: Phone,
    title: 'Phone / WhatsApp',
    value: '+254 700 000 000',
    href: 'https://wa.me/254700000000',
    color: '#25D366',
  },
  {
    icon: MapPin,
    title: 'Venue Address',
    value: 'BBS Mall, Westlands, Nairobi, Kenya',
    href: 'https://maps.google.com/?q=BBS+Mall+Westlands+Nairobi',
    color: '#f59e0b',
  },
]

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter / X', handle: '@NairobiAISummit' },
  { icon: Linkedin, href: '#', label: 'LinkedIn', handle: 'Nairobi AI Summit' },
  { icon: Instagram, href: '#', label: 'Instagram', handle: '@nairobiaisummit' },
  { icon: Facebook, href: '#', label: 'Facebook', handle: 'Nairobi AI Summit & Expo' },
  { icon: Youtube, href: '#', label: 'YouTube', handle: 'Nairobi AI Summit' },
]

const enquiryTypes = [
  'General Information',
  'Ticketing & Registration',
  'Sponsorship & Partnership',
  'Exhibition & Booth',
  'Speaker Application',
  'Startup Application',
  'Media & Press',
  'Volunteer / Ambassador',
  'Other',
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', type: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const update = (field: string, value: string) => setForm({ ...form, [field]: value })

  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="hero-bg absolute inset-0" />
        <div className="grid-pattern absolute inset-0 opacity-40" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
              <MessageSquare size={12} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Get In Touch</span>
            </div>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold font-display text-white leading-tight mb-6">
            Let&apos;s <span className="gradient-text">Connect</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto">
            Whether you&apos;re looking to attend, sponsor, exhibit, speak, or partner — we&apos;re here.
            Our team responds within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {contactMethods.map((method, i) => {
              const Icon = method.icon
              return (
                <motion.a
                  key={method.title}
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-2xl p-6 group cursor-pointer"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                    style={{ background: `${method.color}20` }}
                  >
                    <Icon size={20} style={{ color: method.color }} />
                  </div>
                  <p className="text-gray-500 text-xs font-semibold tracking-wider uppercase mb-1">{method.title}</p>
                  <p className="text-white font-medium text-sm group-hover:text-blue-400 transition-colors">{method.value}</p>
                </motion.a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main content: Form + Map */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <SectionHeader
                badge="Contact Form"
                title="Send Us a"
                highlight="Message"
                centered={false}
                subtitle="Fill in the form below and we'll get back to you within 24 hours."
              />

              <div className="glass-card rounded-3xl p-8 mt-10">
                {submitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-5">
                      <CheckCircle size={32} className="text-green-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                    <p className="text-gray-400">We&apos;ll get back to you at <span className="text-blue-400">{form.email}</span> within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                        <input
                          type="text" required placeholder="Your full name"
                          value={form.name} onChange={(e) => update('name', e.target.value)}
                          className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                        <input
                          type="email" required placeholder="your@email.com"
                          value={form.email} onChange={(e) => update('email', e.target.value)}
                          className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                        <input
                          type="tel" placeholder="+254 700 000 000"
                          value={form.phone} onChange={(e) => update('phone', e.target.value)}
                          className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Enquiry Type</label>
                        <select
                          value={form.type} onChange={(e) => update('type', e.target.value)}
                          className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white text-sm focus:outline-none focus:border-blue-500/50 transition-all appearance-none"
                        >
                          <option value="" disabled className="bg-summit-dark">Select type</option>
                          {enquiryTypes.map((t) => (
                            <option key={t} value={t} className="bg-summit-dark">{t}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                      <input
                        type="text" placeholder="Brief subject line"
                        value={form.subject} onChange={(e) => update('subject', e.target.value)}
                        className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                      <textarea
                        rows={5} required placeholder="Tell us how we can help..."
                        value={form.message} onChange={(e) => update('message', e.target.value)}
                        className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/50 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2"
                      style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', boxShadow: '0 0 40px rgba(37,99,235,0.3)' }}
                    >
                      Send Message
                      <ArrowRight size={18} />
                    </button>

                    <p className="text-center text-xs text-gray-600">We respond within 24 hours · All messages are confidential</p>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Map placeholder */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Find Us</h3>
                <div
                  className="rounded-2xl overflow-hidden relative"
                  style={{ height: '280px', background: 'linear-gradient(135deg, #0a0a2a, #0f1025)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <div className="absolute inset-0 grid-pattern opacity-50" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                    <MapPin size={32} className="text-blue-400 mb-3" />
                    <p className="text-white font-bold text-lg">BBS Mall, Westlands</p>
                    <p className="text-gray-400 text-sm mt-1">Nairobi, Kenya</p>
                    <a
                      href="https://maps.google.com/?q=BBS+Mall+Westlands+Nairobi"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold text-blue-400 transition-all"
                      style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)' }}
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/254700000000"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl transition-all hover:scale-[1.02] group"
                style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.25)' }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'rgba(37,211,102,0.2)' }}>
                  💬
                </div>
                <div>
                  <p className="text-white font-bold">WhatsApp Us</p>
                  <p className="text-sm" style={{ color: '#25D366' }}>+254 700 000 000 · Quick replies</p>
                </div>
                <ArrowRight size={16} className="text-green-400 ml-auto group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Social Links */}
              <div className="glass-card rounded-2xl p-6">
                <h4 className="text-sm font-semibold text-white mb-4">Follow the Summit</h4>
                <div className="space-y-3">
                  {socialLinks.map(({ icon: Icon, href, label, handle }) => (
                    <a
                      key={label}
                      href={href}
                      className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg glass flex items-center justify-center group-hover:border-blue-500/40 transition-all">
                        <Icon size={14} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">{label}</p>
                        <p className="text-[11px] text-gray-600">{handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Office hours */}
              <div className="glass-card rounded-2xl p-6">
                <h4 className="text-sm font-semibold text-white mb-4">Office Hours (EAT)</h4>
                <div className="space-y-2 text-sm">
                  {[
                    { day: 'Monday – Friday', hours: '8:00 AM – 6:00 PM' },
                    { day: 'Saturday', hours: '9:00 AM – 1:00 PM' },
                    { day: 'Sunday', hours: 'Closed' },
                  ].map((item) => (
                    <div key={item.day} className="flex items-center justify-between">
                      <span className="text-gray-400">{item.day}</span>
                      <span className={item.hours === 'Closed' ? 'text-gray-600' : 'text-white font-medium'}>{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
