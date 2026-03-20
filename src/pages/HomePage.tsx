import React, { type ReactNode } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { CLOUDINARY_URLS } from '../config/cloudinary'

function Container({ children }: { children: ReactNode }) {
  return <div className="w-full px-4 sm:px-6 lg:px-8">{children}</div>
}

function StatCounter({ end, label, suffix = "" }: { end: number; label: string; suffix?: string }) {
  const [count, setCount] = React.useState(0)
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  React.useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const increment = end / steps
      let current = 0
      
      const timer = setInterval(() => {
        current += increment
        if (current >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      
      return () => clearInterval(timer)
    }
  }, [isInView, end])

  return (
    <div ref={ref} className="text-center">
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-500"
      >
        {count}{suffix}
      </motion.div>
      <div className="mt-2 text-xs sm:text-sm font-medium uppercase tracking-wider text-gray-400">{label}</div>
    </div>
  )
}

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  return (
    <div className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={CLOUDINARY_URLS.homePage} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/60 to-gray-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-transparent" />
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(135deg, transparent 25%, rgba(255,255,255,0.1) 25%, rgba(255,255,255,0.1) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.1) 75%)`,
            backgroundSize: "60px 60px"
          }}
        />
      </motion.div>

      <Navigation variant="transparent" />

      <Container>
        <div className="relative flex min-h-screen flex-col justify-center py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-4xl"
          >
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.9] sm:leading-[0.85] tracking-wide text-white">
              Precision Engineered.
              <br />
              Global Reliability.
              <br />
              Your Future.
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-white/80 leading-relaxed"
            >
              Your trusted partner for precision manufacturing solutions, built on excellence and engineered for global impact.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)" }}
                whileTap={{ scale: 0.97 }}
                className="magnetic-border relative inline-flex h-14 sm:h-12 items-center justify-center rounded-lg bg-blue-600 px-6 sm:px-8 text-sm sm:text-xs font-semibold uppercase tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-blue-700"
                href="/contact"
              >
                Explore Solutions
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </Container>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent" />
    </div>
  )
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-black/60">
      {children}
    </div>
  )
}

function CapabilityCard({ title, description, backgroundImage }: { title: string; description: string; backgroundImage?: string }) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4, boxShadow: "0 12px 24px rgba(0,0,0,0.08)" }}
      className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300"
    >
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        {backgroundImage ? (
          <motion.img 
            src={backgroundImage} 
            alt={title} 
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-gray-100 to-gray-200" />
        )}
      </div>
      
      {/* Content Section */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        
        {/* Accent Line */}
        <div className="mt-4 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-30" />
      </div>
    </motion.div>
  )
}

function HomePage() {
  const capabilitiesRef = React.useRef(null)
  const isCapabilitiesInView = useInView(capabilitiesRef, { once: true })

  return (
    <div className="min-h-screen bg-gray-50 w-full no-overflow">
      <div className="w-full bg-white section-full">
        <Hero />

        <section ref={capabilitiesRef} className="py-24 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isCapabilitiesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Core Manufacturing Capabilities
              </h2>
              <p className="text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
                From concept to execution, our teams deliver precision manufacturing with quality-first processes and advanced engineering expertise.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <CapabilityCard
                title="Precision Tools"
                description="Advanced precision engineering tools for exacting specifications and tight tolerances"
                backgroundImage={CLOUDINARY_URLS.homePage1}
              />
              <CapabilityCard
                title="Iron die casting"
                description="High-quality iron die casting solutions with superior strength and durability"
                backgroundImage={CLOUDINARY_URLS.dieCastingDies}
              />
              <CapabilityCard
                title="Custom Manufacturing"
                description="Tailored manufacturing solutions designed to meet your specific requirements"
                backgroundImage={CLOUDINARY_URLS.postMainImage}
              />
            </div>
          </Container>
        </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-blue-200 max-w-2xl mx-auto">
              Your trusted partner for precision manufacturing excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6 text-center transition-all duration-300 hover:border-blue-500"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="mx-auto h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg"
              >
                🏆
              </motion.div>
              <h3 className="mt-4 text-xl font-bold text-white mb-2">ISO Certified Quality</h3>
              <p className="text-gray-300">Maintain strict quality standards with documented SOPs and inspections.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6 text-center transition-all duration-300 hover:border-blue-500"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="mx-auto h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg"
              >
                ⚙️
              </motion.div>
              <h3 className="mt-4 text-xl font-bold text-white mb-2">Precision Manufacturing</h3>
              <p className="text-gray-300">High accuracy engineering with advanced machinery and tooling.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6 text-center transition-all duration-300 hover:border-blue-500"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="mx-auto h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg"
              >
                👥
              </motion.div>
              <h3 className="mt-4 text-xl font-bold text-white mb-2">Experienced Leadership</h3>
              <p className="text-gray-300">Decades of industry experience delivering reliable solutions.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6 text-center transition-all duration-300 hover:border-blue-500"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="mx-auto h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg"
              >
                🏭
              </motion.div>
              <h3 className="mt-4 text-xl font-bold text-white mb-2">OEM & MNC Supplier</h3>
              <p className="text-gray-300">Trusted supplier to leading OEMs and multinational companies.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6 text-center transition-all duration-300 hover:border-blue-500"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="mx-auto h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg"
              >
                ⏰
              </motion.div>
              <h3 className="mt-4 text-xl font-bold text-white mb-2">On-Time Delivery</h3>
              <p className="text-gray-300">Strong production planning ensuring consistent delivery schedules.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 p-6 text-center transition-all duration-300 hover:border-blue-500"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="mx-auto h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg"
              >
                🏗️
              </motion.div>
              <h3 className="mt-4 text-xl font-bold text-white mb-2">Advanced Infrastructure</h3>
              <p className="text-gray-300">Modern manufacturing setup for hydraulic fittings, moulding, die casting and tooling.</p>
            </motion.div>
          </div>

          {/* Company Strength Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-20"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
              Company Strength
            </h3>
            <p className="text-lg text-blue-200 max-w-2xl mx-auto mb-12">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCounter end={20} label="Years Experience" suffix="+" />
            <StatCounter end={100} label="Clients Served" suffix="+" />
            <StatCounter end={50} label="Precision Components" suffix="+" />
            <StatCounter end={99} label="Quality Consistency" suffix="%" />
          </div>
        </Container>
      </section>

        <footer className="bg-gray-900 py-12">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <div className="flex items-center gap-3">
                  <img src={CLOUDINARY_URLS.logo} alt="PMI Toolings" className="h-10 w-auto" />
                  <div>
                    <div className="text-sm font-extrabold uppercase tracking-wide text-white">PMI Toolings</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid grid-cols-2 gap-6 text-sm text-gray-400 lg:grid-cols-4">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'About', to: '/about' },
                    { label: 'Products', to: '/products' },
                    { label: 'Quality', to: '/quality' },
                    { label: 'Industries', to: '/industries' },
                    { label: 'Contact', to: '/contact' }
                  ].map((x) => (
                    <motion.div
                      key={x.label}
                      whileHover={{ x: 2 }}
                      className="overflow-hidden"
                    >
                      <Link to={x.to} className="block hover:text-white transition-colors duration-300">
                        {x.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="text-sm font-semibold uppercase tracking-wide text-white/70">
                  Precision Manufacturing
                </div>
              </div>
            </div>
          </Container>
        </footer>
      </div>
    </div>
  )
}

export default HomePage
