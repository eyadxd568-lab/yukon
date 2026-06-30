
import { useState } from 'react'
import Reveal from '../components/Reveal'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitSuccess(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setTimeout(() => setSubmitSuccess(false), 5000)
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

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
            <span className="text-primary-300 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Get In Touch</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">Contact Us</h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Let's Discuss Your Next Project
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <Reveal>
              <div className="space-y-12">
                <div>
                  <span className="text-primary-600 font-semibold text-sm uppercase tracking-[0.2em] mb-6 block">Contact Information</span>
                  <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">Get in Touch</h2>
                  <p className="text-xl text-slate-600 leading-relaxed">
                    Ready to start your next engineering or construction project? Our team is here to help.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="flex items-start gap-6 p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-primary-200 transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-8 h-8 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-3">Address</h4>
                      <p className="text-lg text-slate-600 leading-relaxed">
                        Yukon International Contracting LLC<br />
                        P.O. Box 14884<br />
                        Dubai, United Arab Emirates
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-primary-200 transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-8 h-8 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-3">Phone</h4>
                      <p className="text-lg text-slate-600 leading-relaxed">
                        Tel: +971 4 2854460<br />
                        Fax: +971 4 2854470<br />
                        Mobile: +971 50 383 7425
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-primary-200 transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-8 h-8 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-3">Email</h4>
                      <p className="text-lg text-slate-600 leading-relaxed">
                        info@yukonintl.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-primary-200 transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-8 h-8 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-3">Business Hours</h4>
                      <p className="text-lg text-slate-600 leading-relaxed">
                        Sunday - Thursday: 8:00 AM - 6:00 PM<br />
                        Friday - Saturday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Contact Form */}
            <Reveal delay={0.2}>
              <div className="bg-slate-50 p-12 rounded-3xl border border-slate-100">
                {submitSuccess ? (
                  <div className="text-center py-16">
                    <div className="w-24 h-24 bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle2 className="w-12 h-12 text-secondary-600" />
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-6">Message Sent!</h3>
                    <p className="text-xl text-slate-600">
                      Thank you for contacting us. We will get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div>
                      <label htmlFor="name" className="block text-lg font-semibold text-slate-900 mb-4">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-6 py-5 rounded-2xl border-2 border-slate-200 bg-white text-lg focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all duration-300 outline-none"
                        placeholder="Your full name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label htmlFor="email" className="block text-lg font-semibold text-slate-900 mb-4">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-6 py-5 rounded-2xl border-2 border-slate-200 bg-white text-lg focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all duration-300 outline-none"
                          placeholder="your@email.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-lg font-semibold text-slate-900 mb-4">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-6 py-5 rounded-2xl border-2 border-slate-200 bg-white text-lg focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all duration-300 outline-none"
                          placeholder="+971 XX XXX XXXX"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-lg font-semibold text-slate-900 mb-4">Subject</label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-6 py-5 rounded-2xl border-2 border-slate-200 bg-white text-lg focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all duration-300 outline-none"
                      >
                        <option value="">Select a subject</option>
                        <option value="project">New Project Inquiry</option>
                        <option value="service">Service Information</option>
                        <option value="quote">Request a Quote</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-lg font-semibold text-slate-900 mb-4">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-6 py-5 rounded-2xl border-2 border-slate-200 bg-white text-lg focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all duration-300 outline-none resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary !px-12 !py-6 !text-xl !rounded-3xl flex items-center justify-center gap-4 shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40 hover:scale-105 transition-all duration-300"
                    >
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-6 h-6" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-20 bg-slate-50">
        <div className="container-custom">
          <Reveal>
            <div className="aspect-[21/9] bg-gradient-to-br from-slate-200 to-slate-300 rounded-3xl flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-20 h-20 text-slate-500 mx-auto mb-6" />
                <p className="text-2xl font-semibold text-slate-700">Google Maps Integration</p>
                <p className="text-slate-500 text-lg">Dubai, United Arab Emirates</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default Contact
