
import Reveal from '../components/Reveal'
import { 
  Building2, 
  Flame, 
  Zap, 
  Droplets, 
  ThermometerSnowflake, 
  Cog,
  Wrench,
  Droplet,
  Layers,
  ChevronRight
} from 'lucide-react'
import { Link } from 'react-router-dom'

const Services = () => {
  const services = [
    {
      icon: Building2,
      title: 'Construction - Building & Infrastructure',
      description: 'Specialized in the construction of building and infrastructure activities such as substations, pumping stations, and pipeline chambers.',
      details: [
        'Complete civil works for industrial and commercial buildings',
        'Substation construction and upgrades',
        'Pumping station civil works',
        'Pipeline chambers and valve stations',
        'Infrastructure development',
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Cog,
      title: 'MEP - Infrastructure and Building',
      description: 'Complete Mechanical, Electrical and Plumbing solutions for infrastructure and building projects of all scales.',
      details: [
        'Full MEP system design and installation',
        'Infrastructure MEP works',
        'Commercial building MEP',
        'Industrial facility MEP',
        'Coordination with all stakeholders',
      ],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Flame,
      title: 'Fire Detection & Fire Alarm',
      description: 'Comprehensive fire detection and alarm systems including feasibility studies, design, and coordination with local authorities.',
      details: [
        'Feasibility & verification studies',
        'Fire detection and alarm control systems',
        'PAVA (Public Address and Voice Alarm) systems',
        'Design development & planning services',
        'Coordination with Dubai Civil Defense',
      ],
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: Droplet,
      title: 'Fire Fighting & Fire Suppression',
      description: 'Complete fire protection solutions including sprinkler systems, foam systems, and specialized suppression systems.',
      details: [
        'Site fire main & building fire protection system design',
        'Hydraulic calculations',
        'Sprinkler riser layout & hanger design',
        'Fire pump design & specifications',
        'Underground utility & joint trench planning',
        'Design and installation of specialized fire suppression systems like FM-200, foam systems etc.',
      ],
      color: 'from-red-500 to-rose-600'
    },
    {
      icon: Droplets,
      title: 'Pumping Stations',
      description: 'Design, supply, installation, automation, testing and commissioning of pumping stations on a turnkey basis.',
      details: [
        'Potable water pumping stations',
        'Irrigation pumping systems',
        'Fire pumping stations',
        'Chilled water pumping stations',
        'Sewage and wastewater pumping stations',
        'Process pumping stations',
        'Complete automation and control systems',
      ],
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Zap,
      title: 'Electrical Switchgear & Low Current Works',
      description: 'Comprehensive electrical solutions including switchgear, power distribution, and low current systems.',
      details: [
        'Coordination with utility companies',
        'Underground utility & joint trench planning',
        'Building loads / calculations & usage analysis',
        'Single-line diagrams of various electrical systems',
        'Building services & distribution systems',
        'Telephone & data communication systems',
        'Fire alarm & security systems',
        'Cable television (CATV) & video systems',
        'Building management systems (BMS) & control',
      ],
      color: 'from-yellow-500 to-amber-600'
    },
    {
      icon: Wrench,
      title: 'Drainage & Plumbing Works',
      description: 'Installation and modernization of all kinds of plumbing and drainage systems in residences and commercial facilities.',
      details: [
        'Complete plumbing system installation',
        'Drainage system design and installation',
        'Sanitary fixtures installation',
        'Water supply systems',
        'Modernization and upgrades',
        'Commercial and residential projects',
      ],
      color: 'from-teal-500 to-emerald-600'
    },
    {
      icon: Layers,
      title: 'Instrumentation & Automation',
      description: 'Complete instrument engineering and systems engineering services from startup to maintenance.',
      details: [
        'Supply, installation and maintenance of transmitters, switches & gauges for pressure, temperature, flow and level application, analyzers, control valves, on/off valves, breather valves, safety valves, panels, junction boxes, cable laying & termination, perforated cable tray work, pedestal fabrication.',
        'Supply, installation and maintenance of DCS and PLC systems, SCADA systems, hazardous area control systems, fire and gas systems and process installation, termination & commissioning of indicators, transmitters and controllers, valves & other field instruments.',
        'Testing, calibration & loop checking through fully trained technicians with certified testing equipment.',
      ],
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: ThermometerSnowflake,
      title: 'Heating, Ventilation and Air Conditioning',
      description: 'Comprehensive HVAC solutions including feasibility studies, energy conservation, and building management systems.',
      details: [
        'Feasibility & Energy conservation studies',
        'Heating and cooling load calculations',
        'Exhaust systems, Industrial ventilation & Dust collector systems',
        'Kitchen hood exhaust & Make-up air design',
        'Energy studies & building energy simulation',
        'Building envelope studies including insulation & Fenestration',
        'Building management systems: control, Direct Digital Control (DDC).',
      ],
      color: 'from-cyan-500 to-sky-600'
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
            <span className="text-primary-300 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Our Capabilities</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">Our Services</h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Comprehensive Engineering & Construction Solutions
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services List */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <Reveal>
            <div className="text-center mb-20">
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">What We Offer</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Complete Range of Services</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                From concept to commissioning, we deliver end-to-end engineering and construction solutions
              </p>
            </div>
          </Reveal>
          
          <div className="space-y-20">
            {services.map((service, index) => (
              <Reveal key={index} delay={index * 0.1}>
                <div className={`grid grid-cols-1 lg:grid-cols-3 gap-12 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className="lg:col-span-1">
                    <div className={`sticky top-32 bg-gradient-to-br ${service.color} p-10 rounded-3xl`}>
                      <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center mb-8">
                        <service.icon className="w-12 h-12 text-white" />
                      </div>
                      <h3 className="text-3xl font-bold text-white">{service.title}</h3>
                    </div>
                  </div>
                  <div className="lg:col-span-2">
                    <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100">
                      <p className="text-xl text-slate-700 mb-10 leading-relaxed">{service.description}</p>
                      <h4 className="text-xl font-bold text-slate-900 mb-6">Key Deliverables:</h4>
                      <ul className="space-y-4">
                        {service.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                              <ChevronRight className="w-4 h-4 text-primary-600" />
                            </div>
                            <span className="text-slate-700 leading-relaxed">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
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
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Ready to Start Your Project?</h2>
              <p className="text-xl text-primary-100 mb-12 leading-relaxed">
                Let's collaborate to deliver exceptional engineering and construction solutions tailored to your needs.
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

export default Services
