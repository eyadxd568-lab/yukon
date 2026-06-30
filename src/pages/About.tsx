
import Reveal from '../components/Reveal'
import { 
  CheckCircle2, 
  Shield, 
  Award, 
  Users, 
  Target, 
  TrendingUp,
  Building2,
  Cog,
  Zap,
  Leaf,
  ChevronRight
} from 'lucide-react'
import { Link } from 'react-router-dom'

const About = () => {
  const values = [
    { icon: Award, title: 'Quality First', description: 'Every project is delivered with uncompromising attention to quality and compliance.' },
    { icon: Shield, title: 'Safety Always', description: 'Health, safety and environmental protection remain integral to every activity we undertake.' },
    { icon: Target, title: 'Integrity', description: 'We believe in transparency, professionalism and long-term client relationships built on trust.' },
    { icon: Zap, title: 'Innovation', description: 'We continuously adopt modern engineering practices and technologies to improve project delivery.' },
    { icon: Users, title: 'Customer Commitment', description: 'Our clients\' success is the foundation of our success.' },
  ]

  const whyChooseUs = [
    'Complete EPC and Design-Build Solutions',
    'Experienced Engineering & Project Management Team',
    'Infrastructure & Utility Project Specialists',
    'Strong Quality Management Systems',
    'ISO Certified Management Systems',
    'DCD Approved Fire Protection Contractor',
    'Proven Track Record across the UAE',
    'End-to-End Project Delivery from Design to Commissioning',
  ]

  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="py-32 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary-500 rounded-full blur-3xl" />
        </div>
        
        <div className="container-custom relative z-10 text-center">
          <Reveal>
            <span className="text-primary-300 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">About Yukon International</h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Building the Future with Engineering Excellence
            </p>
          </Reveal>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary-50 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-70" />
        
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1000&q=80" 
                    alt="Yukon Team" 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div>
                <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Company Overview</span>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">
                  Engineering Infrastructure That Powers Tomorrow
                </h2>

                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Yukon International Contracting LLC is a UAE-based Engineering, Procurement, and Construction (EPC) company delivering high-quality infrastructure, Buildings, MEP, and electromechanical solutions across the United Arab Emirates.
                </p>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Since our establishment, we've built a reputation for delivering reliable, safe, and innovative engineering solutions that meet the highest industry standards. Our multidisciplinary team of engineers, project managers, and skilled technicians combines technical expertise with practical experience to execute projects efficiently while maintaining exceptional quality, safety, and environmental standards.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Today, Yukon has become a trusted engineering partner for critical infrastructure projects involving pumping stations, water transmission systems, MEP installations, fire protection systems, industrial automation, and utility infrastructure.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-32 bg-slate-50">
        <div className="container-custom">
          <Reveal>
            <div className="text-center mb-20">
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Our Principles</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Mission, Vision & Values</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">The guiding principles that shape everything we do at Yukon International</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            <Reveal>
              <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-100/50 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl flex items-center justify-center mb-8 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Target className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h3>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    To deliver exceptional engineering and construction solutions that exceed client expectations, while maintaining the highest standards of quality, safety, and environmental responsibility.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-secondary-100/50 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-secondary-600 to-secondary-700 rounded-3xl flex items-center justify-center mb-8 shadow-lg shadow-secondary-500/30 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h3>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    To be the leading EPC contractor in the UAE, recognized for innovation, reliability, and excellence in delivering complex infrastructure and MEP projects.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-slate-100/50 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-700 to-slate-900 rounded-3xl flex items-center justify-center mb-8 shadow-lg shadow-slate-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Commitment</h3>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    Every project we undertake is driven by four key principles: Engineering Excellence, Quality Without Compromise, Safety in Every Operation, and Long-term Client Satisfaction.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <Reveal key={index} delay={index * 0.1}>
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 group hover:border-primary-200 transition-all duration-300 hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <Reveal>
            <div className="text-center mb-20">
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Why Yukon</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Our Competitive Advantages</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">What makes Yukon International the right partner for your engineering and construction needs</p>
            </div>
          </Reveal>
          
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {whyChooseUs.map((item, index) => (
                <Reveal key={index} delay={index * 0.08}>
                  <div className="flex items-center gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all duration-300 group">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle2 className="w-5 h-5 text-primary-600" />
                    </div>
                    <p className="text-slate-700 font-semibold">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-32 bg-slate-950">
        <div className="container-custom">
          <Reveal>
            <div className="text-center mb-20">
              <span className="text-primary-400 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Areas of Specialization</h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto">Comprehensive engineering and construction capabilities across multiple sectors</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Building2, title: 'Infrastructure Construction', desc: 'Pumping stations, reservoirs, utility networks, substations, pipeline systems.' },
              { icon: Cog, title: 'MEP Engineering', desc: 'Complete Mechanical, Electrical and Plumbing systems for all project types.' },
              { icon: Zap, title: 'Electrical Systems', desc: 'Power distribution, switchgear, low current systems, BMS, structured cabling.' },
              { icon: Leaf, title: 'Technology & Innovation', desc: 'AutoCAD, state-of-the-art design software, 3D modeling, and modern project management.' },
            ].map((item, index) => (
              <Reveal key={index} delay={index * 0.15}>
                <div className="bg-slate-900 p-10 rounded-3xl border border-slate-800 group hover:border-primary-700/50 transition-all duration-300 hover:-translate-y-3">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-secondary-500 rounded-full blur-3xl" />
        </div>
        
        <div className="container-custom text-center relative z-10">
          <Reveal>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Ready to Discuss Your Project?</h2>
              <p className="text-xl text-primary-100 mb-12 leading-relaxed">
                Let's collaborate to deliver exceptional engineering solutions that exceed expectations.
              </p>
              <Link to="/contact" className="group bg-white text-primary-700 hover:bg-slate-100 !px-12 !py-6 !text-xl !rounded-3xl inline-flex items-center font-semibold transition-all duration-300 hover:scale-105 shadow-2xl">
                Get in Touch Today
                <ChevronRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default About

