import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  CheckCircle2, 
  Zap, 
  Shield, 
  Award, 
  Users, 
  Target, 
  TrendingUp,
  Building2,
  Flame,
  Zap as ZapIcon,
  Droplets,
  ThermometerSnowflake,
  Cog,
  ChevronRight
} from 'lucide-react'
import Reveal from '../components/Reveal'

const Home = () => {
  const stats = [
    { number: '15+', label: 'Years Experience' },
    { number: '200+', label: 'Projects Completed' },
    { number: '50+', label: 'Expert Engineers' },
    { number: '100%', label: 'Client Satisfaction' },
  ]

  const whyChooseUs = [
    { 
      icon: Zap, 
      title: 'Engineering Excellence', 
      description: 'Delivering technically superior solutions with precision, innovation, and uncompromising quality standards.' 
    },
    { 
      icon: Shield, 
      title: 'Uncompromising Safety', 
      description: 'Health, safety, and environmental protection integrated into every aspect of our operations.' 
    },
    { 
      icon: Award, 
      title: 'Quality Assured', 
      description: 'ISO certified processes ensuring the highest standards of workmanship and project delivery.' 
    },
    { 
      icon: Users, 
      title: 'Expert Team', 
      description: 'Highly skilled engineers and technicians with extensive industry experience and dedication.' 
    },
  ]

  const services = [
    { 
      icon: Building2, 
      title: 'MEP Engineering', 
      description: 'Complete Mechanical, Electrical & Plumbing solutions for commercial and industrial projects.',
      color: 'from-blue-500 to-blue-600'
    },
    { 
      icon: Flame, 
      title: 'Fire Protection', 
      description: 'Advanced fire detection, alarm systems, and specialized suppression solutions for maximum safety.',
      color: 'from-orange-500 to-red-600'
    },
    { 
      icon: ZapIcon, 
      title: 'Electrical Systems', 
      description: 'Power distribution, switchgear, low current systems, and complete electrical infrastructure.',
      color: 'from-yellow-500 to-amber-600'
    },
    { 
      icon: Droplets, 
      title: 'Pumping Stations', 
      description: 'Design, supply, and automation of pumping stations for water, sewage, and industrial applications.',
      color: 'from-cyan-500 to-blue-600'
    },
    { 
      icon: ThermometerSnowflake, 
      title: 'HVAC Solutions', 
      description: 'Energy-efficient heating, ventilation, air conditioning, and industrial cooling systems.',
      color: 'from-teal-500 to-emerald-600'
    },
    { 
      icon: Cog, 
      title: 'Instrumentation & Automation', 
      description: 'PLC, SCADA, DCS systems, and process automation for industrial facilities.',
      color: 'from-purple-500 to-violet-600'
    },
  ]

  const projects = [
    { 
      id: 1, 
      title: 'DEWA Substation Complex', 
      category: 'Electrical', 
      description: '11kV substation construction with comprehensive MEP works',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80'
    },
    { 
      id: 2, 
      title: 'Pumping Station Infrastructure', 
      category: 'Infrastructure', 
      description: 'Complete water & sewage pumping station with full automation',
      image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80'
    },
    { 
      id: 3, 
      title: 'Commercial Tower MEP', 
      category: 'MEP', 
      description: 'Full MEP installation for premium commercial development',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-950">
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-20 left-10 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
            <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-secondary-500 rounded-full filter blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
          </div>
          
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        </div>

        <div className="relative z-10 container-custom text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-secondary-400 animate-pulse" />
              <span className="text-sm font-medium text-primary-100">Premier EPC Contractor in the UAE</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.05] tracking-tight">
              Engineering the
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-300 to-secondary-400">
                Future of Infrastructure
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Yukon International Contracting LLC delivers exceptional EPC, MEP, and engineering solutions across the United Arab Emirates, setting new standards in quality and innovation.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link 
                to="/projects" 
                className="group btn-primary !px-10 !py-5 !text-lg !rounded-2xl !shadow-2xl !shadow-primary-500/40 hover:!shadow-primary-500/50 transition-all duration-300 hover:scale-105">
                View Our Projects
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/contact" 
                className="group btn-secondary !bg-white/10 !border-white/30 !text-white hover:!bg-white hover:!text-slate-900 !px-10 !py-5 !text-lg !rounded-2xl transition-all duration-300 hover:scale-105">
                Get in Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Scroll to Explore</span>
            <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
              <motion.div
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-3 bg-white/70 rounded-full"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-gradient-to-r from-primary-600 to-primary-800 border-y border-primary-500/20">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Reveal key={index} delay={index * 0.1}>
                <div className="text-center">
                  <motion.p
                    key={stat.number}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight"
                  >
                    {stat.number}
                  </motion.p>
                  <p className="text-primary-100 font-medium text-base md:text-lg">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary-50 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-70" />
        
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1000&q=80" 
                    alt="Yukon International Project" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                </div>
                
                {/* Floating Card */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 max-w-xs"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-secondary-500/30">
                      <Award className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-slate-900">ISO</p>
                      <p className="text-sm text-slate-500 font-medium">Certified Quality</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {['9001:2015', '14001:2015', '45001:2018'].map((cert, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-secondary-500" />
                        <span className="text-sm text-slate-600">{cert}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div>
                <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">About Us</span>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
                  Building Trust Through
                  <span className="text-primary-600 block">Engineering Excellence</span>
                </h2>

                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Yukon International Contracting LLC is a UAE-based Engineering, Procurement, and Construction (EPC) company delivering high-quality infrastructure, Buildings, MEP, and electromechanical solutions across the United Arab Emirates.
                </p>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                  Since our establishment, we've built a reputation for delivering reliable, safe, and innovative engineering solutions that meet the highest industry standards. Our multidisciplinary team combines technical expertise with practical experience.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {[
                    'Dubai Civil Defense Approved',
                    'DEWA Registered Vendor',
                    'EtihadWE Certified',
                    'Proven Track Record'
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl">
                      <CheckCircle2 className="w-6 h-6 text-secondary-500 flex-shrink-0" />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <Link to="/about" className="group btn-primary !px-8 !py-4 !rounded-2xl inline-flex items-center text-base">
                  Learn More About Yukon
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-slate-50">
        <div className="container-custom">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Why Choose Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Our Core Strengths</h2>
              <p className="text-xl text-slate-600">What sets us apart and makes us the preferred choice for complex engineering projects</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <Reveal key={index} delay={index * 0.15}>
                <div className="group bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-primary-100/50 transition-all duration-500 border border-slate-100 hover:-translate-y-3">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-10 h-10 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Comprehensive Services</h2>
              <p className="text-xl text-slate-600">From concept to commissioning, we deliver end-to-end engineering and construction solutions</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Reveal key={index} delay={index * 0.15}>
                <div className="group relative bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${service.color}`} />
                  <div className="p-10">
                    <div className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                    <p className="text-slate-600 mb-8 leading-relaxed">{service.description}</p>
                    <Link to="/services" className="inline-flex items-center text-primary-600 font-semibold gap-2 group-hover:gap-3 transition-all">
                      Explore Service
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          
          <Reveal delay={0.4}>
            <div className="text-center mt-16">
              <Link to="/services" className="group btn-primary !px-10 !py-5 !rounded-2xl inline-flex items-center text-base">
                View All Services
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-32 bg-slate-950">
        <div className="container-custom">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-primary-400 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Portfolio</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Featured Projects</h2>
              <p className="text-xl text-slate-400">Showcasing our engineering excellence through successfully completed projects</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Reveal key={index} delay={index * 0.2}>
                <Link 
                  to="/projects" 
                  className="group relative bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-500/10">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className="inline-flex px-3 py-1.5 bg-primary-500/20 text-primary-300 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border border-primary-400/30">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary-300 transition-colors">{project.title}</h3>
                    <p className="text-slate-400 text-sm">{project.description}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          
          <Reveal delay={0.4}>
            <div className="text-center mt-16">
              <Link to="/projects" className="group bg-white text-slate-900 hover:bg-slate-100 !px-10 !py-5 !rounded-2xl inline-flex items-center text-base font-semibold transition-all duration-300 hover:scale-105">
                View All Projects
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Reveal>
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-12 rounded-3xl border border-primary-200 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-200/50 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl flex items-center justify-center mb-8 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Target className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h3>
                  <p className="text-slate-700 leading-relaxed text-lg">
                    To deliver exceptional engineering and construction solutions that exceed client expectations, while maintaining the highest standards of quality, safety, and environmental responsibility.
                  </p>
                </div>
              </div>
            </Reveal>
            
            <Reveal delay={0.15}>
              <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 p-12 rounded-3xl border border-secondary-200 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-secondary-200/50 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-secondary-600 to-secondary-700 rounded-3xl flex items-center justify-center mb-8 shadow-lg shadow-secondary-500/30 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h3>
                  <p className="text-slate-700 leading-relaxed text-lg">
                    To be the leading EPC contractor in the UAE, recognized for innovation, reliability, and excellence in delivering complex infrastructure and MEP projects.
                  </p>
                </div>
              </div>
            </Reveal>
            
            <Reveal delay={0.3}>
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-12 rounded-3xl border border-slate-200 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-slate-200/50 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-700 to-slate-900 rounded-3xl flex items-center justify-center mb-8 shadow-lg shadow-slate-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Values</h3>
                  <p className="text-slate-700 leading-relaxed text-lg">
                    Quality First, Safety Always, Integrity, Innovation, and Customer Commitment guide everything we do at Yukon International.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary-500 rounded-full blur-3xl" />
        </div>
        
        <div className="container-custom text-center relative z-10">
          <Reveal>
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight tracking-tight">
                Ready to Start Your Next
                <span className="text-primary-300 block">Engineering Project?</span>
              </h2>
              <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
                Let's work together to bring your vision to life with engineering excellence, unmatched quality, and professional dedication.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link 
                  to="/contact" 
                  className="group btn-primary !px-12 !py-6 !text-xl !rounded-3xl !shadow-2xl !shadow-primary-500/40 hover:!shadow-primary-500/50 transition-all duration-300 hover:scale-105">
                  Get a Free Quote
                  <ChevronRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/projects" 
                  className="group bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white hover:text-slate-900 !px-12 !py-6 !text-xl !rounded-3xl text-white font-semibold transition-all duration-300 hover:scale-105">
                  View Our Portfolio
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default Home
