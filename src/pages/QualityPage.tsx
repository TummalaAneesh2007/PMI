import React, { type ReactNode } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { CLOUDINARY_URLS } from '../config/cloudinary'

function Container({ children }: { children: ReactNode }) {
  return <div className="w-full px-4 sm:px-6 lg:px-8">{children}</div>
}

// Process Flow Components
function ProcessStep({ stepNumber, title, description, icon, delay }: { 
  stepNumber: number; 
  title: string; 
  description: string; 
  icon: string; 
  delay: number;
}) {
  const [isHovered, setIsHovered] = React.useState(false)
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: delay }}
      whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.2)" }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative bg-gray-800/50 backdrop-blur-sm rounded-xl border border-blue-500/20 p-6 cursor-pointer transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ duration: 0.5, delay: delay + 0.2 }}
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg"
          >
            {icon}
          </motion.div>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: delay + 0.3 }}
              className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold"
            >
              {stepNumber}
            </motion.div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: delay + 0.4 }}
            className="text-gray-300 text-sm leading-relaxed"
          >
            {description}
          </motion.p>
        </div>
      </div>

      {/* Tooltip on hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute z-10 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg shadow-lg border border-blue-500/30"
          >
            <div className="font-semibold mb-1">{title}</div>
            <div className="text-gray-300">Click for more details</div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
              <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function FlowArrow({ delay }: { delay: number }) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex justify-center my-4"
    >
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div className="w-0.5 h-8 bg-gradient-to-b from-blue-400 to-blue-600"></div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
          <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-blue-600"></div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function DecisionPoint({ delay }: { delay: number }) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: delay }}
      className="flex justify-center my-6"
    >
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg"
        >
          <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center">
            <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </motion.div>
        
        {/* Branching arrow - only green path */}
        <div className="absolute top-16 left-1/2 transform -translate-x-1/2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: delay + 0.2 }}
            className="relative"
          >
            <div className="w-0.5 h-12 bg-green-500"></div>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
              <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-green-500"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

function SuccessPath({ title, description, icon, delay }: { 
  title: string; 
  description: string; 
  icon: string; 
  delay: number;
}) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(34, 197, 94, 0.2)" }}
      className="bg-green-900/30 backdrop-blur-sm rounded-xl border border-green-500/30 p-4 cursor-pointer transition-all duration-300"
    >
      <div className="flex items-center gap-3">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={isInView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.5, delay: delay + 0.2 }}
          whileHover={{ scale: 1.1, rotate: 10 }}
          className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-xl shadow-lg"
        >
          {icon}
        </motion.div>
        <div>
          <h4 className="text-green-400 font-semibold">{title}</h4>
          <p className="text-green-300/80 text-sm">{description}</p>
        </div>
      </div>
    </motion.div>
  )
}

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  return (
    <div className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={CLOUDINARY_URLS.qualityAndCertification} alt="" className="h-full w-full object-cover" />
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
            backgroundImage: `linear-gradient(90deg, transparent 24%, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,0.05) 75%, rgba(255,255,255,0.05) 76%, transparent 77%, transparent), linear-gradient(0deg, transparent 24%, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,0.05) 75%, rgba(255,255,255,0.05) 76%, transparent 77%, transparent)`,
            backgroundSize: "50px 50px"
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
              Quality &
              <br />
              Certification
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mt-6 max-w-2xl text-lg md:text-xl text-white/80 leading-relaxed"
            >
              Our commitment to excellence is proven through rigorous certifications and uncompromising quality standards that meet global OEM requirements.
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

function QualityPage() {
  return (
    <div className="min-h-screen bg-gray-50 w-full no-overflow">
      <Hero />

      <section id="commitment" className="py-20 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 gap-12 lg:grid-cols-1"
            >
              <div className="lg:col-span-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Commitment</h2>
                <div className="mt-6 space-y-4 text-lg text-gray-600 leading-relaxed">
                  <p>
                    Quality is the foundation of everything we do. Our comprehensive quality management system ensures consistency, reliability, and excellence in every product we deliver.
                  </p>
                  <p>
                    We maintain comprehensive quality management systems that demonstrate our commitment to international standards of quality, environmental responsibility, and occupational health and safety.
                  </p>
                  <p>
                    Regular audits and continuous improvement processes ensure we not only meet but exceed industry standards and customer expectations.
                  </p>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Section Separator */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

        {/* Quality Standards & Digital Systems Section */}
        <section className="py-20 bg-white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Quality Standards</h2>
              <p className="mt-4 text-lg text-gray-600">
                Consistent, documented, and technology-driven quality management
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Left Column: Quality Standards */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center"
                  >
                    <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Quality Standards</h3>
                    <p className="text-sm text-gray-600">ISO & SOPs</p>
                  </div>
                </div>

                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    PMI is ISO certified, and all operations are carried out strictly in accordance with established Standard Operating Procedures (SOPs). Every process is documented, monitored, and reviewed periodically to ensure consistent quality and compliance.
                  </p>
                  
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                        <svg className="h-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-gray-700">ISO Certified Operations</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                        <svg className="h-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-gray-700">Documented Procedures</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                        <svg className="h-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-gray-700">Periodic Reviews</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                        <svg className="h-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-gray-700">Consistent Quality</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: ERP Implementation */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg"
                  >
                    ⚙
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Digital Systems</h3>
                    <p className="text-sm text-gray-600">ERP & Quality Tools</p>
                  </div>
                </div>

                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    We leverage advanced digital systems to enhance our quality management capabilities. Our ERP system provides real-time visibility into production processes, quality metrics, and compliance tracking.
                  </p>
                  
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-gray-700">Enhanced Traceability</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-gray-700">Data-Driven Decisions</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Section Separator */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

        {/* Process Flow Chart Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-20">
          <div className="absolute inset-0 opacity-5">
            <div className="h-full w-full" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='7' cy='7' r='7'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "60px 60px",
              backgroundRepeat: 'repeat'
            }} />
          </div>
          
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Quality Process Flow
              </h2>
              <p className="mt-4 text-lg text-white/80">
                Multispindle Machining Quality Control Process
              </p>
            </motion.div>

            <div className="relative">
              {/* Process Steps */}
              <div className="space-y-4">
                <ProcessStep
                  stepNumber={1}
                  title="RM Inspection"
                  description="Raw material inspection for quality and specifications"
                  icon="🔍"
                  delay={0.1}
                />

                <FlowArrow delay={0.2} />

                <ProcessStep
                  stepNumber={2}
                  title="Production Setup & First Piece Inspection"
                  description="Setup approval and first piece quality check"
                  icon="⚙️"
                  delay={0.3}
                />

                <FlowArrow delay={0.4} />

                <ProcessStep
                  stepNumber={3}
                  title="Production Start"
                  description="Begin manufacturing process with quality monitoring"
                  icon="🏭"
                  delay={0.5}
                />

                <FlowArrow delay={0.6} />

                <ProcessStep
                  stepNumber={4}
                  title="Hourly Inspection / Batching"
                  description="Regular quality checks and batch processing"
                  icon="⏰"
                  delay={0.7}
                />

                <FlowArrow delay={0.8} />

                <ProcessStep
                  stepNumber={5}
                  title="In-Process Quality Check"
                  description="Ongoing quality verification during production"
                  icon="🔬"
                  delay={0.9}
                />

                <FlowArrow delay={1.0} />

                <ProcessStep
                  stepNumber={6}
                  title="Final Inspection"
                  description="Comprehensive quality assessment of finished products"
                  icon="✅"
                  delay={1.1}
                />

                <FlowArrow delay={1.2} />

                <ProcessStep
                  stepNumber={7}
                  title="Gauge Checking & Visual Inspection"
                  description="Final quality verification and visual assessment"
                  icon="📏"
                  delay={1.3}
                />

                <FlowArrow delay={1.4} />
                
                <SuccessPath
                  title="Packing & Stacking"
                  description="Quality-approved components packed and prepared"
                  icon="📦"
                  delay={1.6}
                />
                
                <FlowArrow delay={1.7} />
                
                <SuccessPath
                  title="Dispatch"
                  description="Shipped to customer with quality certification"
                  icon="🚚"
                  delay={1.8}
                />
              </div>

              {/* Corrective Action Process Note */}
              <div className="ml-8 md:ml-16 mt-8">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.1)" }}
                  className="rounded-xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:border-blue-300"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-xl shadow-lg"
                    >
                      📋
                    </motion.div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Corrective Action Process</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Continuous improvement through systematic analysis and process optimization
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700">Root cause analysis</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700">Process optimization protocols</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700">Continuous improvement cycle</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </Container>
        </section>

        {/* Section Separator */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

        {/* Quality Philosophy Section */}
        <section id="philosophy" className="py-20 bg-gray-50">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="relative">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="absolute -top-8 -left-8 h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl"
                >
                  "
                </motion.div>
                
                <div className="relative bg-white rounded-2xl border border-gray-200 p-12 shadow-lg">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Quality Philosophy</h2>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="text-lg md:text-xl leading-7 md:leading-8 text-gray-700 italic"
                  >
                    Quality is central to everything we do. We follow strict quality controls at every stage of manufacturing, from raw material selection to final inspection, to ensure consistent and reliable products. Through precision processes, skilled workmanship, and continuous improvement, we deliver components that meet OEM standards and customer expectations.
                  </motion.p>
                  
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="mt-8 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Section Separator */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

        <footer className="bg-gray-900 py-16">
          <Container>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-4">
                  <img src={CLOUDINARY_URLS.logo} alt="PMI Toolings" className="h-12 w-auto" />
                  <div>
                    <div className="text-sm font-extrabold uppercase tracking-wide text-white">PMI Toolings</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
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
                      <Link to={x.to} className="block hover:text-white transition-colors duration-300 text-gray-300 hover:text-white">
                        {x.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="text-center lg:text-right">
                  <div className="text-base font-semibold text-white/90">
                    ISO Certified • Quality Assured
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </footer>
    </div>
  )
}

export default QualityPage
