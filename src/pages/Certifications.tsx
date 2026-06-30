
import Reveal from '../components/Reveal'
import { Award, Shield, CheckCircle2, FileCheck, Users, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Certifications = () => {
  const certifications = [
    {
      icon: Award,
      title: 'ISO 9001:2015',
      description: 'Quality Management System - Demonstrating our commitment to quality and continuous improvement.',
    },
    {
      icon: Shield,
      title: 'ISO 14001:2015',
      description: 'Environmental Management System - Ensuring environmentally responsible operations.',
    },
    {
      icon: Users,
      title: 'ISO 45001:2018',
      description: 'Occupational Health & Safety Management System - Prioritizing worker safety.',
    },
    {
      icon: FileCheck,
      title: 'Dubai Civil Defense Approved',
      description: 'Approved contractor for specialized fire protection works in Dubai.',
    },
    {
      icon: CheckCircle2,
      title: 'DEWA Registered Vendor',
      description: 'Registered and approved vendor for Dubai Electricity and Water Authority projects.',
    },
    {
      icon: CheckCircle2,
      title: 'EtihadWE Approved',
      description: 'Approved contractor for Etihad Water and Electricity projects.',
    },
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
            <span className="text-primary-300 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Our Credentials</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">Certifications</h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Our Commitment to Excellence & Compliance
            </p>
          </Reveal>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <Reveal>
            <div className="text-center mb-20">
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Our Certifications</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Certifications & Approvals</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Internationally recognized certifications and local authority approvals demonstrating our capabilities
              </p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <Reveal key={index} delay={index * 0.15}>
                <div className="group bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:border-primary-200 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                    <cert.icon className="w-12 h-12 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{cert.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{cert.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Safety */}
      <section className="py-32 bg-slate-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Reveal>
              <div className="bg-white p-12 rounded-3xl border border-slate-100 shadow-xl">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl flex items-center justify-center mb-8">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Quality Assurance</h2>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  We maintain excellent performance in terms of cost control, quality of work, and compliance with performance schedules.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  As a matter of policy, the construction cost for all projects is estimated before proceeding with the design and a detailed scope of work. This initial effort helps to determine a realistic construction budget and an appropriate period of service for design. Our ISO 9001:2015 certification ensures that every project follows rigorous quality control processes.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="bg-white p-12 rounded-3xl border border-slate-100 shadow-xl">
                <div className="w-20 h-20 bg-gradient-to-br from-secondary-600 to-secondary-700 rounded-3xl flex items-center justify-center mb-8">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Health, Safety & Environment</h2>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Our commitment to execute projects with the highest quality, on schedule, and within budget while adhering to excellent standards of health, safety and environmental protection has positioned Yukon to be recognized as an icon in Electro-Mechanical Engineering.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Health, safety, and environmental protection remain integral to every activity we undertake, ensuring the well-being of our team and stakeholders.
                </p>
              </div>
            </Reveal>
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
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Ready to Partner With Us?</h2>
              <p className="text-xl text-primary-100 mb-12 leading-relaxed">
                Our certifications and approvals demonstrate our commitment to delivering the highest quality work.
              </p>
              <Link to="/contact" className="group bg-white text-primary-700 hover:bg-slate-100 !px-12 !py-6 !text-xl !rounded-3xl inline-flex items-center font-semibold transition-all duration-300 hover:scale-105 shadow-2xl">
                Get in Touch
                <ChevronRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default Certifications
