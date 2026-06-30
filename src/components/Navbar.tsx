import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronRight, Building2 } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'Clients', path: '/clients' },
    { name: 'Careers', path: '/careers' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-100 py-4' : 'bg-transparent py-6'}`}>
      <div className="container-custom flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary-500/30">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">Yukon</span>
            <span className="text-xs font-semibold text-primary-600 block -mt-1 tracking-widest uppercase">International</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`relative px-4 py-2.5 text-sm font-medium transition-all duration-300 rounded-full hover:text-primary-600 hover:bg-primary-50/50 ${location.pathname === link.path ? 'text-primary-700 bg-primary-50/70' : 'text-gray-700'}`}>
            <span className="relative z-10">{link.name}</span>
          </Link>
        ))}
        <Link to="/contact" className="ml-4 btn-primary !px-7 !py-3 rounded-2xl text-sm font-semibold shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:scale-105 transition-all duration-300">
          Get a Quote
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden p-3 rounded-2xl hover:bg-gray-100 transition-all duration-300"
      >
        {isOpen ? <X className="w-6 h-6 text-gray-900" /> : <Menu className="w-6 h-6 text-gray-900" />}
      </button>
    </div>

    {/* Mobile Navigation */}
    <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl">
            <div className="container-custom py-6 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 ${location.pathname === link.path ? 'bg-gradient-to-r from-primary-50 to-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                  <span className="font-semibold text-base">{link.name}</span>
                  <ChevronRight className="w-5 h-5" />
                </Link>
              ))}
              <Link
                to="/contact"
                className="btn-primary w-full text-center mt-4 rounded-2xl py-4">
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
    </AnimatePresence>
    </nav>
  )
}

export default Navbar
