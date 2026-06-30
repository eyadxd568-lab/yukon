
import Reveal from '../components/Reveal'
import { Users, TrendingUp, Award, Shield, Zap, ChevronRight } from 'lucide-react'


const Careers = () => {
  const benefits = [
    { icon: Award, title: 'Competitive Compensation', description: 'Market-leading salary and performance-based incentives' },
    { icon: Shield, title: 'Health & Safety', description: 'Comprehensive health insurance and strict safety protocols' },
    { icon: TrendingUp, title: 'Career Growth', description: 'Continuous learning and professional development opportunities' },
    { icon: Users, title: 'Great Team', description: 'Work with experienced professionals in a collaborative environment' },
    { icon: Zap, title: 'Work-Life Balance', description: 'Flexible hours and supportive work culture' },
  ]

  const culture = [
    'Excellence in everything we do',
    'Safety as our top priority',
    'Continuous learning and improvement',
    'Teamwork and collaboration',
    'Integrity and transparency',
    'Innovation and creativity',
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
            <span className="text-primary-300 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Join Our Team</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">Careers</h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Join Our Team of Engineering Excellence
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <Reveal>
            <div className="text-center mb-20">
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Why Yukon</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Build Your Career With Us</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Yukon International Contracting LLC is composed of highly motivated engineers, skilled workers, and technicians who enjoy a long professional history in local and international markets in the field of mechanical systems, electrical, plumbing, and instrumentation. We strongly believe in being one of the best in quality and reliability to provide the services. The management and the staff continue to increase and ensure our services to get the aspirations of our clients.
              </p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {benefits.map((benefit, index) => (
              <Reveal key={index} delay={index * 0.15}>
                <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 group hover:border-primary-200 transition-all duration-500 hover:-translate-y-3">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="w-10 h-10 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{benefit.title}</h3>
                  <p className="text-lg text-slate-600 leading-relaxed">{benefit.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 p-12 rounded-3xl border border-primary-100">
              <h3 className="text-3xl font-bold text-slate-900 mb-10 text-center">Our Culture</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {culture.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 bg-white p-6 rounded-2xl">
                    <ChevronRight className="w-6 h-6 text-primary-600 flex-shrink-0" />
                    <span className="text-lg text-slate-700 font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-32 bg-slate-50">
        <div className="container-custom">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Current Openings</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Join Our Team</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                We are always looking for talented individuals to join our team. Check back frequently for new opportunities.
              </p>
            </div>
          </Reveal>
          
          <Reveal>
            <div className="bg-white p-16 rounded-3xl shadow-xl text-center border border-slate-100">
              <Users className="w-24 h-24 text-primary-600 mx-auto mb-8" />
              <h3 className="text-3xl font-bold text-slate-900 mb-6">No Current Openings</h3>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                We don't have any open positions at the moment, but we're always interested in hearing from talented individuals.
              </p>
              <p className="text-lg text-slate-700">
                Send your resume to <a href="mailto:careers@yukonintl.com" className="text-primary-600 font-bold hover:text-primary-700">careers@yukonintl.com</a>
              </p>
            </div>
          </Reveal>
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
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Ready to Join Yukon?</h2>
              <p className="text-xl text-primary-100 mb-12 leading-relaxed">
                Send us your resume and let's explore how you can contribute to our engineering excellence.
              </p>
              <a href="mailto:careers@yukonintl.com" className="group bg-white text-primary-700 hover:bg-slate-100 !px-12 !py-6 !text-xl !rounded-3xl inline-flex items-center font-semibold transition-all duration-300 hover:scale-105 shadow-2xl">
                Send Your Resume
                <ChevronRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default Careers
