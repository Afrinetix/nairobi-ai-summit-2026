import Link from 'next/link'
import { Mail, Phone, MapPin, Twitter, Linkedin, Instagram, Facebook, Youtube, Zap, ExternalLink } from 'lucide-react'

const footerLinks = {
  summit: [
    { label: 'About the Summit', href: '/about' },
    { label: 'Speakers', href: '/speakers' },
    { label: 'Expo & Exhibition', href: '/expo' },
    { label: 'Startup Showcase', href: '/startups' },
    { label: 'Gallery', href: '/gallery' },
  ],
  attend: [
    { label: 'Get Tickets', href: '/tickets' },
    { label: 'Media Registration', href: '/media' },
    { label: 'Sponsors & Partners', href: '/sponsors' },
    { label: 'Become a Sponsor', href: '/sponsors' },
    { label: 'Exhibit With Us', href: '/expo' },
  ],
  info: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Press Kit', href: '/media' },
    { label: 'FAQ', href: '/about#faq' },
    { label: 'Code of Conduct', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
}

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter/X' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="relative bg-summit-dark border-t border-white/[0.06] overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Pre-footer CTA */}
      <div className="border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-5">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Seats Filling Fast</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
                Be Part of Africa&apos;s Most{' '}
                <span className="gradient-text">Influential AI Platform</span>
              </h3>
              <p className="text-gray-400 text-lg">
                Join 5,000+ delegates from 50+ countries shaping the future of AI in Africa.
                August 6–8, 2026 · BBS Mall, Nairobi.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/tickets"
                className="btn-primary flex-1 text-center text-base"
                style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)', boxShadow: '0 0 30px rgba(37,99,235,0.3)' }}
              >
                Get Your Ticket
              </Link>
              <Link href="/sponsors" className="btn-outline flex-1 text-center text-base">
                Become a Sponsor
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group w-fit">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Zap size={20} className="text-white" fill="white" />
              </div>
              <div>
                <div className="text-base font-bold tracking-tight text-white font-display">NAIROBI AI SUMMIT</div>
                <div className="text-[10px] text-blue-400 tracking-widest font-semibold uppercase">& EXPO 2026</div>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Africa&apos;s premier platform where governments, investors, startups, and innovators converge to shape the future of AI on the continent.
            </p>

            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-blue-400 mt-0.5 shrink-0" />
                <span>BBS Mall, Westlands, Nairobi, Kenya</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-blue-400 shrink-0" />
                <a href="mailto:info@nairobiaisummit.co.ke" className="hover:text-blue-400 transition-colors">
                  info@nairobiaisummit.co.ke
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-purple-400 shrink-0" />
                <a href="mailto:partner@nairobiaisummit.co.ke" className="hover:text-purple-400 transition-colors">
                  partner@nairobiaisummit.co.ke
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-cyan-400 shrink-0" />
                <a href="tel:+254700000000" className="hover:text-cyan-400 transition-colors">
                  +254 700 000 000
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-8">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/40 transition-all hover:shadow-lg hover:shadow-blue-500/10"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Summit</h4>
            <ul className="space-y-3">
              {footerLinks.summit.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-blue-400 transition-colors animated-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Attend</h4>
            <ul className="space-y-3">
              {footerLinks.attend.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-blue-400 transition-colors animated-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-5">Information</h4>
            <ul className="space-y-3">
              {footerLinks.info.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-blue-400 transition-colors animated-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Organizers */}
        <div className="mt-16 pt-8 border-t border-white/[0.06]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <span>Organised by:</span>
              <div className="flex items-center gap-4">
                <div className="px-4 py-2 glass rounded-lg">
                  <span className="text-white font-semibold text-sm">Afrinetix</span>
                  <span className="text-blue-400 text-xs ml-1">Solutions</span>
                </div>
                <div className="px-4 py-2 glass rounded-lg">
                  <span className="text-white font-semibold text-sm">Ishmar</span>
                  <span className="text-purple-400 text-xs ml-1">Expo</span>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-xs text-center">
              © 2026 Nairobi AI Summit & Expo. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
