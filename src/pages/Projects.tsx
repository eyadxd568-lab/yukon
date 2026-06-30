
import { useState } from 'react'
import Reveal from '../components/Reveal'
import { Filter, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Electrical', 'MEP', 'Fire Protection', 'Infrastructure', 'Pumping Stations']

  const projects = [
    { 
      id: 1, 
      title: 'DEWA Substation Complex', 
      category: 'Electrical', 
      description: '11kV substation construction with comprehensive MEP and fire protection works',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80'
    },
    { 
      id: 2, 
      title: 'Pumping Station Infrastructure', 
      category: 'Pumping Stations', 
      description: 'Complete water and sewage pumping station with full automation and control systems',
      image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80'
    },
    { 
      id: 3, 
      title: 'Commercial Tower MEP', 
      category: 'MEP', 
      description: 'Full MEP installation for premium commercial development in Dubai',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80'
    },
    { 
      id: 4, 
      title: 'D Station Buildings Phase I', 
      category: 'Infrastructure', 
      description: 'Complete infrastructure and MEP works for industrial complex',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80'
    },
    { 
      id: 5, 
      title: 'Fire Protection System - D9 & D10', 
      category: 'Fire Protection', 
      description: 'Foam deluge and water deluge systems for industrial facilities',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80'
    },
    { 
      id: 6, 
      title: 'DEWA MBR Project', 
      category: 'Electrical', 
      description: 'Electrical and instrumentation works for major DEWA project',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80'
    },
  ]

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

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
            <span className="text-primary-300 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Our Portfolio</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">Our Projects</h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Showcasing Our Engineering Excellence
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="container-custom">
          <Reveal>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 text-slate-700">
                <Filter className="w-6 h-6 text-primary-600" />
                <span className="font-semibold text-lg">Filter by Category:</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg shadow-primary-500/30'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-32 bg-slate-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.15}>
                <Link 
                  to="#" 
                  className="group relative bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className="inline-flex px-4 py-2 bg-primary-500/90 text-white rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary-300 transition-colors">{project.title}</h3>
                    <p className="text-slate-300 text-sm">{project.description}</p>
                    <div className="mt-6 flex items-center text-primary-300 font-semibold gap-2 group-hover:gap-3 transition-all">
                      View Project Details <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-500 text-xl">No projects found in this category.</p>
            </div>
          )}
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
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Have a Project in Mind?</h2>
              <p className="text-xl text-primary-100 mb-12 leading-relaxed">
                Let's work together to bring your vision to life with the same engineering excellence seen in our portfolio.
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

export default Projects
