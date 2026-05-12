'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, Play, Camera, Film, Grid, ZoomIn } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'

const categories = ['All', 'Keynotes', 'Expo', 'Networking', 'Startups', 'Workshops']

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80', category: 'Keynotes', label: 'Opening Keynote', size: 'large' },
  { src: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&q=80', category: 'Expo', label: 'Innovation Expo Floor', size: 'medium' },
  { src: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80', category: 'Startups', label: 'Startup Showcase', size: 'small' },
  { src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80', category: 'Keynotes', label: 'Keynote Stage', size: 'medium' },
  { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80', category: 'Networking', label: 'VIP Networking', size: 'large' },
  { src: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&q=80', category: 'Workshops', label: 'Technical Workshop', size: 'small' },
  { src: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600&q=80', category: 'Networking', label: 'Delegate Networking', size: 'medium' },
  { src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80', category: 'Workshops', label: 'Hackathon Zone', size: 'small' },
  { src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80', category: 'Expo', label: 'Demo Stations', size: 'medium' },
  { src: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80', category: 'Keynotes', label: 'Panel Discussion', size: 'large' },
  { src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&q=80', category: 'Startups', label: 'Pitch Competition', size: 'medium' },
  { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80', category: 'Networking', label: 'Team Collaboration', size: 'small' },
  { src: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80', category: 'Expo', label: 'Product Demos', size: 'small' },
  { src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80', category: 'Workshops', label: 'AI Workshop', size: 'medium' },
  { src: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80', category: 'Startups', label: 'Investor Meetings', size: 'large' },
]

const highlights = [
  { src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80', title: 'Opening Ceremony Highlights', duration: '3:24', views: '48K' },
  { src: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80', title: 'Expo Floor Tour 360°', duration: '5:12', views: '32K' },
  { src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80', title: 'Best Startup Pitches 2026', duration: '12:08', views: '91K' },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxImg, setLightboxImg] = useState<string | null>(null)

  const filtered = galleryImages.filter((img) =>
    activeCategory === 'All' || img.category === activeCategory
  )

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
              <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Summit Gallery</span>
            </div>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold font-display text-white leading-tight mb-6">
            The <span className="gradient-text">Experience</span>
            <br />In Every Frame
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xl text-gray-400">
            Relive the energy, innovation, and connections of Africa&apos;s most electrifying AI event.
          </motion.p>
        </div>
      </section>

      {/* Highlight Reels */}
      <section className="section-padding bg-summit-dark relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeader badge="Highlight Reels" title="Cinematic" highlight="Moments" />

          <div className="grid md:grid-cols-3 gap-6 mt-14">
            {highlights.map((video, i) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative rounded-2xl overflow-hidden cursor-pointer group"
              >
                <div className="aspect-video relative">
                  <Image src={video.src} alt={video.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', border: '2px solid rgba(255,255,255,0.4)' }}
                    >
                      <Play size={20} className="text-white ml-1" fill="white" />
                    </motion.div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-semibold text-sm mb-1">{video.title}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Film size={10} /> {video.duration}</span>
                      <span>{video.views} views</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Photo Gallery" title="Summit" highlight="Photography" />

          {/* Filter */}
          <div className="flex gap-2 flex-wrap justify-center mt-10 mb-12">
            <Grid size={16} className="text-gray-600 self-center" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'text-gray-400 glass hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
            >
              {filtered.map((img, i) => (
                <motion.div
                  key={`${img.src}-${i}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="relative overflow-hidden rounded-2xl cursor-pointer group break-inside-avoid mb-4"
                  onClick={() => setLightboxImg(img.src)}
                >
                  <Image
                    src={img.src}
                    alt={img.label}
                    width={400}
                    height={img.size === 'large' ? 400 : img.size === 'medium' ? 280 : 200}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-sm font-semibold">{img.label}</p>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-md mt-1 inline-block"
                      style={{ background: 'rgba(59,130,246,0.3)', color: '#93c5fd' }}
                    >
                      {img.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn size={18} className="text-white drop-shadow-lg" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Cinematic drone section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=1400&q=80"
            alt="Nairobi Aerial"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(3,7,17,0.95) 40%, rgba(3,7,17,0.6) 100%)' }} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
              <Film size={12} className="text-cyan-400" />
              <span className="text-cyan-400 text-xs font-semibold tracking-wider uppercase">Aerial Footage</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-5">
              Nairobi from{' '}
              <span className="gradient-text">Above</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Cinematic drone footage of the Silicon Savannah — Africa&apos;s beating tech heart —
              captured exclusively for the Nairobi AI Summit 2026.
            </p>
            <button
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl font-semibold text-white transition-all"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)' }}
            >
              <Play size={18} fill="white" />
              Watch Aerial Reel (4K)
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
            onClick={() => setLightboxImg(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImg}
                alt="Gallery"
                width={1200}
                height={700}
                className="w-full h-auto rounded-2xl"
              />
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-all"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
