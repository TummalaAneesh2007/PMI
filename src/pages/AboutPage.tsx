import React, { type ReactNode } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { CLOUDINARY_URLS } from '../config/cloudinary'

function Container({ children }: { children: ReactNode }) {
  return <div className="w-full px-4 sm:px-6 lg:px-8">{children}</div>
}

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  return (
    <div className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={CLOUDINARY_URLS.aboutUs} alt="" className="h-full w-full object-cover" />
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
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.9] tracking-wide text-white">
              About Us
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mt-6 max-w-2xl text-lg md:text-xl text-white/80 leading-relaxed"
            >
              Our story is built on precision, innovation, and a commitment to delivering excellence for every client.
            </motion.p>

          </motion.div>
        </div>
      </Container>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent" />
    </div>
  )
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="bg-[#f3f3f3] py-5">
      <Container>
        <div className="text-center text-[12px] font-semibold uppercase tracking-[0.18em] text-black/60">
          {title}
        </div>
      </Container>
    </div>
  )
}

function ValueCard({ title, desc, icon }: { title: string; desc: string; icon: string }) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
      className="group rounded-xl border border-gray-200 bg-white p-6 text-center transition-all duration-300 hover:border-blue-300"
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={isInView ? { scale: 1, rotate: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{ scale: 1.1, rotate: 10 }}
        className="mx-auto h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg"
      >
        {icon}
      </motion.div>
      
      <h3 className="mt-4 text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
      
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: "100%" } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-4 h-0.5 bg-blue-500"
      />
    </motion.div>
  )
}

function AboutPage() {
  const storyRef = React.useRef(null)
  const isStoryInView = useInView(storyRef, { once: true })

  return (
    <div className="min-h-screen bg-gray-50 w-full no-overflow">
      <div className="w-full bg-white section-full">
        <Hero />

        <section id="story" className="py-20">
          <Container>
            <motion.div
              ref={storyRef}
              initial={{ opacity: 0, y: 30 }}
              animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Company</h2>
              <p className="mt-4 text-lg text-gray-600">
                In 2005, a group of young and enthusiastic professionals with an excellent academic background combined with excellent latest industrial exposure, including rapid prototyping and reverse engineering, established PMI Toolings Private Limited. PMI was originally intended to be a Precision Die Making Company, manufacturing injection moulds, press tools, jigs, fixtures, and die casting dies, but has since expanded into precision machining and pattern making by pumping in additional investment and moving in high precision State Of The Art CNC machines with the latest Control Systems and multi spindle Wickman machines for mass production items. PMI has already supplied a large number of Precision production parts to both domestic and international markets.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isStoryInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-7"
              >
                <div className="space-y-6">
                  {/* Main Story */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                        <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      Our Journey
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      What started as a vision in 2005 has evolved into a manufacturing powerhouse. Our team of passionate professionals combined academic excellence with cutting-edge industrial expertise to create something extraordinary.
                    </p>
                  </div>

                  {/* Key Capabilities */}
                  <div className="grid grid-cols-1 gap-4">
                    <h4 className="text-lg font-semibold text-gray-900">What We Do Best</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="h-3 w-3 rounded-full bg-blue-600"></div>
                        </div>
                        <div>
                          <h5 className="font-semibold text-gray-900">Precision Tool Making</h5>
                          <p className="text-sm text-gray-600">Injection moulds, press tools, jigs, fixtures, and die casting dies</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="h-3 w-3 rounded-full bg-green-600"></div>
                        </div>
                        <div>
                          <h5 className="font-semibold text-gray-900">Advanced Manufacturing</h5>
                          <p className="text-sm text-gray-600">State-of-the-art CNC machines with latest control systems</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                        <div className="h-6 w-6 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="h-3 w-3 rounded-full bg-purple-600"></div>
                        </div>
                        <div>
                          <h5 className="font-semibold text-gray-900">Mass Production</h5>
                          <p className="text-sm text-gray-600">Multi-spindle Wickman machines for high-volume production</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Global Reach */}
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Global Presence
                    </h4>
                    <p className="text-gray-700">
                      From local beginnings to international markets, we've successfully delivered precision production parts to clients worldwide, building trust through quality and reliability.
                    </p>
                  </div>
                </div>

                              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={isStoryInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-5"
              >
                <div className="space-y-6">
                  {/* Company Stats */}
                  <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-yellow-500 flex items-center justify-center">
                        <svg className="h-5 w-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      Company at a Glance
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-yellow-400">2005</div>
                        <div className="text-xs text-gray-300">Founded</div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-yellow-400">3</div>
                        <div className="text-xs text-gray-300">Facilities</div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-yellow-400">22+</div>
                        <div className="text-xs text-gray-300">Years Experience</div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                        <div className="text-2xl font-bold text-yellow-400">ISO</div>
                        <div className="text-xs text-gray-300">Certified</div>
                      </div>
                    </div>
                  </div>

                  {/* Industries */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-purple-600 flex items-center justify-center">
                        <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      Industries We Serve
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { name: 'Automotive', color: 'blue' },
                        { name: 'Industrial Machinery', color: 'purple' },
                        { name: 'Petroleum', color: 'green' },
                        { name: 'Oil and Gas', color: 'orange' },
                        { name: 'Heavy Earth Moving Equipment', color: 'red' }
                      ].map((industry, index) => (
                        <motion.span
                          key={industry.name}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isStoryInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ duration: 0.3, delay: 0.1 * index }}
                          className={`px-3 py-1.5 rounded-full text-sm font-medium bg-${industry.color}-100 text-${industry.color}-800 border border-${industry.color}-200`}
                        >
                          {industry.name}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Call to Action */}
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white">
                    <h3 className="text-lg font-bold mb-2">Ready to Partner With Us?</h3>
                    <p className="text-blue-100 text-sm mb-4">
                      Discover how our precision manufacturing can elevate your projects
                    </p>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="/contact"
                      className="w-full bg-white text-blue-600 font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-50 transition-colors inline-block text-center"
                    >
                      Get Started
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Leadership Team Section */}
        <section id="leadership-team" className="py-20 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Leadership Team</h2>
              <p className="mt-4 text-lg text-gray-600">
                Visionary leadership driving manufacturing excellence with technical expertise and strategic direction
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto space-y-8">
              {/* Mr. Bhanu Prasad - Technical Director */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.1)" }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200"
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <div className="h-64 md:h-full relative overflow-hidden">
                      <img 
                        src={CLOUDINARY_URLS.bhanuPrasad} 
                        alt="Mr. Bhanu Prasad - Technical Director" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-blue-600/20" />
                    </div>
                  </div>
                  
                  <div className="md:w-2/3 p-8">
                    <div className="mb-4">
                      <motion.h3
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="text-2xl font-bold text-gray-900"
                      >
                        Mr. Bhanu Prasad
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="text-lg text-blue-600 font-semibold"
                      >
                        Technical Director
                      </motion.p>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      className="space-y-4 text-gray-600 leading-relaxed"
                    >
                      <p>
                        Mr. Bhanu Prasad is a seasoned engineering professional with strong technical and leadership expertise. He holds an M.Tech in Engineering and has built a solid foundation by working with reputed organizations in Hyderabad, gaining hands-on experience in advanced manufacturing and engineering practices.
                      </p>
                      
                      <p>
                        He further expanded his global exposure by working in Riyadh, Saudi Arabia, for nearly a decade, where he was involved in technically demanding projects and international quality standards.
                      </p>
                      
                      <p>
                        In 2006, he returned to India and currently heads PMI, driving technical excellence, process optimization, and continuous improvement across operations.
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                      className="mt-6 pt-6 border-t border-gray-200"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">M.Tech</div>
                          <div className="text-sm text-gray-600">Engineering</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">15+</div>
                          <div className="text-sm text-gray-600">Years Global Experience</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">18+</div>
                          <div className="text-sm text-gray-600">Years at PMI</div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Mr. Rambabu - Managing Director */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.1)" }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200"
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <div className="h-64 md:h-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                      >
                        <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                  
                  <div className="md:w-2/3 p-8">
                    <div className="mb-4">
                      <motion.h3
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="text-2xl font-bold text-gray-900"
                      >
                        Mr. Rambabu
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="text-lg text-blue-600 font-semibold"
                      >
                        Managing Director
                      </motion.p>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      className="space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                        <div>
                          <strong className="text-gray-900">Master's Degree in Management</strong>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                        <div>
                          <strong className="text-gray-900">20 years of experience</strong> with reputed organizations in Hyderabad
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                        <div>
                          <strong className="text-gray-900">22+ years managing PMI</strong> along with a fiber wool manufacturing unit
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                        <div>
                          <strong className="text-gray-900">Focus on leadership</strong>, strategic direction, and operational excellence
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                      className="mt-6 pt-6 border-t border-gray-200"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">MBA</div>
                          <div className="text-sm text-gray-600">Management</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">22+</div>
                          <div className="text-sm text-gray-600">Years Leadership</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">2</div>
                          <div className="text-sm text-gray-600">Business Units</div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        <section className="py-20 bg-gray-50">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Values</h2>
              <p className="mt-4 text-lg text-gray-600">
                Core principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <ValueCard
                title="Quality"
                desc="Uncompromising standards in every process"
                icon="🏆"
              />
              <ValueCard
                title="Innovation"
                desc="Embracing technology and new methods"
                icon="💡"
              />
              <ValueCard
                title="Integrity"
                desc="Building trust through transparency"
                icon="🤝"
              />
            </div>
          </Container>
        </section>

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
              className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Engineering Excellence.
                  <br />
                  Building Tomorrow.
                </h2>
                <p className="mt-4 text-lg text-white/80">
                  Partner with precision manufacturing experts who understand your industry challenges and deliver solutions that exceed expectations.
                </p>
                <motion.a
                  whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(255, 255, 255, 0.2)" }}
                  whileTap={{ scale: 0.97 }}
                  className="magnetic-border mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-white px-8 text-sm font-semibold uppercase tracking-wide text-black shadow-lg transition-all duration-300 hover:bg-gray-100"
                  href="/contact"
                >
                  Partner With Us
                </motion.a>
              </div>

              <div className="lg:col-span-6 lg:text-right">
                <div className="text-sm font-semibold uppercase tracking-wide text-white/70">
                  Discover our capabilities.
                </div>
              </div>
            </motion.div>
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

export default AboutPage
