import React, { type ReactNode, useState } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { CLOUDINARY_URLS } from '../config/cloudinary'

function Container({ children }: { children: ReactNode }) {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  )
}

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  return (
    <div className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={CLOUDINARY_URLS.contactUs}
          alt=""
          className="h-full w-full object-cover"
        />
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
          className="absolute inset-0 opacity-20"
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
              Partner with
              <br />
              precision.
              <br />
              Let's build
              <br />
              a huge future together.
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mt-6 max-w-2xl text-lg md:text-xl text-white/80 leading-relaxed"
            >
              Connect with our engineering team to discuss your precision manufacturing needs.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-8"
            >
            </motion.div>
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

function FloatingInput({ 
  label, 
  placeholder, 
  type = "text",
  id,
  error,
  validated,
  value,
  onChange
}: { 
  label: string; 
  placeholder: string; 
  type?: string;
  id: string;
  error?: string;
  validated?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}) {
  const [focused, setFocused] = useState(false)

  return (
    <div className="relative">
      <input
        type={type}
        id={id}
        value={value || ''}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`peer h-12 w-full rounded-lg border bg-white px-4 text-base text-gray-900 placeholder-transparent transition-all duration-300 focus:outline-none focus:ring-2 ${
          error 
            ? 'border-red-500 focus:ring-red-500/20' 
            : validated 
            ? 'border-green-500 focus:ring-green-500/20'
            : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500/20'
        }`}
        placeholder={placeholder}
      />
      <label
        htmlFor={id}
        className={`absolute left-4 top-3 text-sm transition-all duration-300 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:-top-6 peer-focus:text-sm peer-focus:font-medium ${
          focused || value ? '-top-6 text-sm font-medium' : 'top-3.5 text-base text-gray-500'
        } ${
          error 
            ? 'text-red-500' 
            : validated 
            ? 'text-green-500' 
            : focused 
            ? 'text-blue-500' 
            : 'text-gray-500'
        }`}
      >
        {label}
      </label>
      
      <AnimatePresence>
        {validated && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="absolute right-3 top-3.5 text-green-500"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
        )}
        {error && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="absolute right-3 top-3.5 text-red-500"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-xs text-red-500"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    industry: '',
    companyName: '',
    projectDetails: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    try {
      // Create email content
      const emailContent = `
Name: ${formData.name}
Business Email: ${formData.email}
Phone: ${formData.phone}
${formData.industry ? `Industry: ${formData.industry}` : ''}
${formData.companyName ? `Company Name: ${formData.companyName}` : ''}
${formData.projectDetails ? `Project Details: ${formData.projectDetails}` : ''}
      `.trim()

      // Create Gmail mailto link with pre-filled content
      const subject = encodeURIComponent('New Contact Form Submission from PMI Website')
      const body = encodeURIComponent(emailContent)
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=precisionindus@gmail.com&su=${subject}&body=${body}`
      
      // Open Gmail in new tab
      window.open(gmailUrl, '_blank')
      
      // Reset form after opening Gmail
      setFormData({
        name: '',
        email: '',
        phone: '',
        industry: '',
        companyName: '',
        projectDetails: ''
      })
      setSubmitSuccess(true)
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setSubmitSuccess(false)
      }, 3000)
      
    } catch (error) {
      console.error('Error opening email client:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full no-overflow">
      <div className="w-full bg-white section-full">
        <Hero />

        <section id="contact-form" className="py-20">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Get in Touch</h2>
              <p className="mt-4 text-lg text-gray-600">
                Let's discuss your precision manufacturing requirements
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-7"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <FloatingInput
                      label="Name"
                      placeholder="Enter your name"
                      id="name"
                      error={errors.name}
                      validated={!!formData.name && !errors.name}
                      value={formData.name}
                      onChange={(value) => handleInputChange('name', value)}
                    />
                    <FloatingInput
                      label="Business Email"
                      type="email"
                      placeholder="Enter your email"
                      id="email"
                      error={errors.email}
                      validated={!!formData.email && !errors.email}
                      value={formData.email}
                      onChange={(value) => handleInputChange('email', value)}
                    />
                    <FloatingInput
                      label="Phone Number"
                      placeholder="Enter your phone number"
                      id="phone"
                      error={errors.phone}
                      validated={!!formData.phone && !errors.phone}
                      value={formData.phone}
                      onChange={(value) => handleInputChange('phone', value)}
                    />
                    <FloatingInput
                      label="Industry (Optional)"
                      placeholder="Enter your industry"
                      id="industry"
                      error={errors.industry}
                      validated={!!formData.industry && !errors.industry}
                      value={formData.industry}
                      onChange={(value) => handleInputChange('industry', value)}
                    />
                    <FloatingInput
                      label="Company Name (Optional)"
                      placeholder="Enter your company name"
                      id="companyName"
                      error={errors.companyName}
                      validated={!!formData.companyName && !errors.companyName}
                      value={formData.companyName}
                      onChange={(value) => handleInputChange('companyName', value)}
                    />
                  </div>
                  <FloatingInput
                    label="Project Details (Optional)"
                    placeholder="Tell us about your project"
                    id="projectDetails"
                    error={errors.projectDetails}
                    validated={!!formData.projectDetails && !errors.projectDetails}
                    value={formData.projectDetails}
                    onChange={(value) => handleInputChange('projectDetails', value)}
                  />

                  <div className="flex justify-center">
                    <AnimatePresence mode="wait">
                      {submitSuccess ? (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex items-center gap-2 text-green-600"
                        >
                          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="font-medium">Opening Gmail with your message...</span>
                        </motion.div>
                      ) : (
                        <motion.button
                          key="submit"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          disabled={isSubmitting}
                          className="relative inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-sm font-semibold uppercase tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <AnimatePresence>
                            {isSubmitting && (
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute left-3"
                              >
                                <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                              </motion.div>
                            )}
                          </AnimatePresence>
                          <span className={isSubmitting ? 'ml-8' : ''}>
                            {isSubmitting ? 'Sending...' : 'Submit Enquiry'}
                          </span>
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                </form>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-5"
              >
                <div className="space-y-8">
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="group"
                  >
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600"
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </motion.div>
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Factory & Office</h3>
                        <p className="mt-1 text-gray-600">
                          Plot #68, ALEAP industrial estate, Near Pragathi Nagar<br />
                          Kukatpally, Hyderabad-500090
                        </p>
                        <motion.a
                          href="https://maps.app.goo.gl/j2nbz8c5wSv47yj39"
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="mt-2 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 2m0 18l6-3m-6 3l6-3m6 3l2.447-1.224A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 2" />
                          </svg>
                          View on Google Maps
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="group"
                  >
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: 15, scale: 1.1 }}
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600"
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </motion.div>
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">Email & Phone</h3>
                        <div className="mt-1 space-y-1">
                          <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="mailto:precisionindus@gmail.com"
                            className="block text-blue-600 hover:text-blue-700"
                          >
                            precisionindus@gmail.com
                          </motion.a>
                          <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="tel:9848563443"
                            className="block text-blue-600 hover:text-blue-700"
                          >
                            9848563443
                          </motion.a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        <section id="quote" className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-20">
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
                  Engineered with purpose.
                  <br />
                  Built together.
                </h2>
                <p className="mt-4 text-lg text-white/80">
                  Partner with precision manufacturing experts who understand your industry challenges.
                </p>
              </div>

              <div className="lg:col-span-6 lg:text-right">
                <div className="text-sm font-semibold uppercase tracking-wide text-white/70">
                  Partner with precision engineering.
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
                    { label: 'Industries', to: '/industries' },
                    { label: 'Contact', to: '/contact' },
                    { label: 'Resources', to: '#' },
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
                  Get in touch.
                </div>
              </div>
            </div>
          </Container>
        </footer>
      </div>
    </div>
  )
}
