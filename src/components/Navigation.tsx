import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { CLOUDINARY_URLS } from '../config/cloudinary'

interface NavigationProps {
  variant?: 'transparent' | 'solid'
}

function Navigation({ variant = 'transparent' }: NavigationProps) {
  const [isSticky, setIsSticky] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/products', label: 'Products' },
    { path: '/quality', label: 'Quality' },
    { path: '/industries', label: 'Industries' },
    { path: '/contact', label: 'Contact' },
  ]

  const secondaryLinks: Array<{ label: string; href: string }> = []

  const isActiveLink = (path: string) => location.pathname === path

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: isSticky ? 0 : 0 }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          isSticky || variant === 'solid'
            ? 'bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 backdrop-blur-lg shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <motion.img
                src={CLOUDINARY_URLS.logo}
                alt="PMI Toolings"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="h-10 w-auto sm:h-12"
              />
              <div className="flex flex-col">
                <div className="text-sm font-extrabold uppercase tracking-wide text-white sm:text-base">
                  PMI Toolings
                </div>
              </div>
            </motion.div>

            {/* Desktop Navigation - Centered */}
            <div className="hidden lg:flex flex-1 items-center justify-center">
              {/* Primary Navigation */}
              <div className="flex items-center gap-6">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    <Link
                      to={link.path}
                      className={`relative px-4 py-3 text-sm font-medium uppercase tracking-wide transition-all duration-300 rounded-lg hover:bg-white/10 ${
                        isActiveLink(link.path)
                          ? 'text-blue-400 bg-white/5'
                          : isSticky || variant === 'solid'
                          ? 'text-white hover:text-blue-400'
                          : 'text-white/90 hover:text-white'
                      }`}
                    >
                      {link.label}
                      {/* Active Link Indicator */}
                      {isActiveLink(link.path) && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-400"
                          initial={false}
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                      {/* Hover Underline */}
                      <motion.div
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-400 origin-left"
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile CTA Button */}
            <div className="hidden sm:block lg:hidden">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                onClick={() => window.location.href = '/contact'}
              >
                Get Quote
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex flex-col gap-1.5 w-6 h-6 justify-center">
                <motion.div
                  animate={{
                    rotate: isMobileMenuOpen ? 45 : 0,
                    y: isMobileMenuOpen ? 6 : 0,
                  }}
                  className={`h-0.5 w-6 transition-all duration-300 ${
                    isSticky || variant === 'solid' ? 'bg-white' : 'bg-white'
                  }`}
                />
                <motion.div
                  animate={{
                    opacity: isMobileMenuOpen ? 0 : 1,
                    width: isMobileMenuOpen ? 0 : '1.5rem',
                  }}
                  className={`h-0.5 transition-all duration-300 ${
                    isSticky || variant === 'solid' ? 'bg-white' : 'bg-white'
                  }`}
                />
                <motion.div
                  animate={{
                    rotate: isMobileMenuOpen ? -45 : 0,
                    y: isMobileMenuOpen ? -6 : 0,
                  }}
                  className={`h-0.5 w-6 transition-all duration-300 ${
                    isSticky || variant === 'solid' ? 'bg-white' : 'bg-white'
                  }`}
                />
              </div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="border-t border-white/10 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 backdrop-blur-lg lg:hidden"
            >
              <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col gap-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block py-4 px-4 text-base font-medium uppercase tracking-wide transition-all duration-300 rounded-lg hover:bg-white/10 ${
                          isActiveLink(link.path)
                            ? 'text-blue-400 bg-white/5'
                            : 'text-white/80 hover:text-white'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                  {/* Mobile CTA */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navLinks.length * 0.05 }}
                    className="pt-4 border-t border-white/10"
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-blue-600 text-white text-base font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                      onClick={() => {
                        setIsMobileMenuOpen(false)
                        window.location.href = '/contact'
                      }}
                    >
                      Get Quote
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer to prevent content jump when navbar becomes sticky */}
      <div className={`h-16 transition-all duration-300 ${
        isSticky ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`} />
    </>
  )
}

export default Navigation
