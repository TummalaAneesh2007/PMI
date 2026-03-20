import React, { type ReactNode, useState, useRef, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { CLOUDINARY_URLS } from '../config/cloudinary'

function Container({ children }: { children: ReactNode }) {
  return <div className="w-full px-4 sm:px-6 lg:px-8">{children}</div>
}

function StatCounter({ end, label, suffix = '' }: { end: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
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
        className="text-3xl md:text-4xl font-bold text-white"
      >
        {count}{suffix}
      </motion.div>
      <div className="mt-2 text-xs font-medium uppercase tracking-wider text-white/70">{label}</div>
    </div>
  )
}

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  return (
    <div className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={CLOUDINARY_URLS.industriesWePower} alt="" className="h-full w-full object-cover" />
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
        <div className="relative flex min-h-screen flex-col justify-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.9] tracking-wide text-white text-shadow">
              Industries
              <br />
              We Power
              <br />
              Global Excellence.
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl"
            >
              Precision manufacturing solutions that drive innovation across diverse industries worldwide
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="mt-40 flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="magnetic-border relative inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-sm font-semibold uppercase tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-blue-700"
                href="/contact"
              >
                Get Started
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </div>
  )
}

function IndustryCard({ icon, title, description, features, delay, image }: {
  icon: string;
  title: string;
  description: string;
  features: string[];
  delay: number;
  image?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.1)" }}
      className="group relative bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 hover:border-blue-300 transition-all duration-300"
    >
      <div className="relative h-48 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
        {image ? (
          <img src={image} alt={title} className="h-full w-full object-cover" />
        ) : (
          <div className="text-5xl">{icon}</div>
        )}
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-blue-900 mb-3">{title}</h3>
        <p className="text-gray-700 mb-4">{description}</p>
        
        <div className="space-y-2">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
              <span className="text-sm text-gray-600">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function IndustriesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      
      {/* Industries Section */}
      <section className="py-20 bg-gray-50">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-12">
              Delivering precision manufacturing excellence across multiple sectors
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <IndustryCard
              icon="🚗"
              title="Automotive"
              description="Precision components for automotive manufacturing with strict quality standards"
              features={["Engine components", "Transmission parts", "Brake systems"]}
              delay={0.1}
              image={CLOUDINARY_URLS.automotive}
            />
            
            <IndustryCard
              icon="⚙️"
              title="Industrial Machinery"
              description="High-precision parts for industrial equipment and heavy machinery"
              features={["Gear components", "Hydraulic systems", "Pneumatic parts", "Control systems"]}
              delay={0.2}
              image={CLOUDINARY_URLS.industrialMachine}
            />
            
            <IndustryCard
              icon="🛢️"
              title="Petroleum"
              description="Precision components for petroleum industry applications and equipment"
              features={["Pipeline parts", "Valve systems"]}
              delay={0.3}
              image={CLOUDINARY_URLS.petroleum}
            />
            
            <IndustryCard
              icon="🔥"
              title="Oil and Gas"
              description="High-quality components for oil and gas exploration and production"
              features={["Drilling equipment", "Pipeline systems", "Safety components"]}
              delay={0.4}
              image={CLOUDINARY_URLS.oilAndGas}
            />
            
            <IndustryCard
              icon="🚜"
              title="Heavy Earth Moving Equipment"
              description="Robust components for heavy machinery and earth moving equipment"
              features={["Excavator parts", "Bulldozer components", "Hydraulic parts"]}
              delay={0.5}
              image={CLOUDINARY_URLS.heavyEarth}
            />
          </div>
        </Container>
      </section>

      {/* Section Separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

      {/* CTA Section - Matching Products Page Style */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-20">
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='7' cy='7' r='7'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }} />
        </div>
        
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Need Custom Manufacturing Solutions?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Our engineering team is ready to develop precision components tailored to your specific requirements
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)" }}
                whileTap={{ scale: 0.97 }}
                className="magnetic-border inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-sm font-semibold uppercase tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-blue-700"
                href="/contact"
              >
                Get Custom Quote
              </motion.a>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Footer */}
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
                EXPLORE OUR PRODUCTS.
              </div>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  )
}

export default IndustriesPage
