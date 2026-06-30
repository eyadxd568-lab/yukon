
import Reveal from '../components/Reveal'
import { Building2, TrendingUp, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Clients = () => {
  const industries = [
    { icon: Building2, title: 'Government & Authorities', description: 'DEWA, EtihadWE, Dubai Civil Defense, and various government entities' },
    { icon: TrendingUp, title: 'Commercial & Residential', description: 'Shopping malls, office buildings, residential complexes, and mixed-use developments' },
    { icon: Building2, title: 'Industrial', description: 'Factories, industrial parks, manufacturing facilities, and warehouses' },
    { icon: Building2, title: 'Infrastructure', description: 'Pumping stations, substations, pipelines, and utility networks' },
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
            <span className="text-primary-300 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Who We Serve</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">Our Clients</h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Trusted by Leading Organizations Across the UAE
            </p>
          </Reveal>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <Reveal>
            <div className="text-center mb-20">
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Industries Served</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Who We Work With</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                We have successfully delivered projects across a wide range of industries in the United Arab Emirates
              </p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <Reveal key={index} delay={index * 0.15}>
                <div className="group bg-slate-50 p-12 rounded-3xl border border-slate-100 hover:border-primary-200 transition-all duration-500 hover:-translate-y-3">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                    <industry.icon className="w-12 h-12 text-primary-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4">{industry.title}</h3>
                  <p className="text-lg text-slate-600 leading-relaxed">{industry.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Satisfaction */}
      <section className="py-32 bg-slate-950">
        <div className="container-custom">
          <Reveal>
            <div className="text-center mb-20">
              <span className="text-primary-400 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Our Commitment</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Client Satisfaction is Our Priority</h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto">
                "One of the keys to our success is doing everything possible to ensure the success of our clients."
              </p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '100%', label: 'Commitment to Quality' },
              { number: 'On-Time', label: 'Project Delivery' },
              { number: 'Within', label: 'Budget Execution' },
            ].map((item, index) => (
              <Reveal key={index} delay={index * 0.15}>
                <div className="bg-slate-900 p-12 rounded-3xl border border-slate-800 text-center">
                  <p className="text-6xl font-bold text-primary-400 mb-4">{item.number}</p>
                  <p className="text-slate-300 text-xl font-semibold">{item.label}</p>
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
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Join Our List of Satisfied Clients</h2>
              <p className="text-xl text-primary-100 mb-12 leading-relaxed">
                Let's work together to deliver exceptional results for your next project.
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

export default Clients
