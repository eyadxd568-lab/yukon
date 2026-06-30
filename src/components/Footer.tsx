import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Building2, ChevronRight } from 'lucide-react'

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Certifications', path: '/certifications' },
  ]

  const services = [
    { name: 'MEP Engineering', path: '/services' },
    { name: 'Fire Protection', path: '/services' },
    { name: 'Electrical Systems', path: '/services' },
    { name: 'Pumping Stations', path: '/services' },
  ]

  return (
    <footer className="bg-gray-900 text-white pt-24 pb-8 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-500 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tight">Yukon</span>
                <span className="text-xs font-semibold text-primary-400 block -mt-1 tracking-widest uppercase">International</span>
              </div>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed text-lg">
              Leading provider of EPC and design & engineering services in construction, MEP, fire protection, and oil & gas sectors across the UAE.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-800/50 rounded-2xl p-5 border border-gray-700/50">
                <p className="text-3xl font-bold text-primary-400 mb-1">15+</p>
                <p className="text-gray-400 text-sm">Years Experience</p>
              </div>
              <div className="bg-gray-800/50 rounded-2xl p-5 border border-gray-700/50">
                <p className="text-3xl font-bold text-secondary-400 mb-1">200+</p>
                <p className="text-gray-400 text-sm">Projects Completed</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold mb-6 text-gray-100">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-primary-400 transition-colors flex items-center group text-sm"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold mb-6 text-gray-100">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to={service.path}
                    className="text-gray-400 hover:text-primary-400 transition-colors flex items-center group text-sm"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold mb-6 text-gray-100">Contact Us</h4>
            <ul className="space-y-5">
              <li className="flex items-start">
                <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary-400" />
                </div>
                <span className="text-gray-400 text-sm leading-relaxed">
                  P.O. Box 14884<br />
                  Dubai, United Arab Emirates
                </span>
              </li>
              <li className="flex items-center">
                <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary-400" />
                </div>
                <span className="text-gray-400 text-sm">+971 4 2854460</span>
              </li>
              <li className="flex items-center">
                <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary-400" />
                </div>
                <span className="text-gray-400 text-sm">info@yukonintl.com</span>
              </li>
              <li className="flex items-center">
                <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary-400" />
                </div>
                <span className="text-gray-400 text-sm">Sun - Thu: 8:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Yukon International Contracting LLC. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/" className="text-gray-500 hover:text-primary-400 transition-colors">Privacy Policy</Link>
              <Link to="/" className="text-gray-500 hover:text-primary-400 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
