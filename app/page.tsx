
'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <nav className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-['Pacifico'] text-gray-800">Sarkin Kara</h1>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-600 hover:text-gray-900 cursor-pointer">Home</Link>
            <Link href="/portfolio" className="text-gray-600 hover:text-gray-900 cursor-pointer">Portfolio</Link>
            <Link href="/services" className="text-gray-600 hover:text-gray-900 cursor-pointer">Services</Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900 cursor-pointer">About</Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900 cursor-pointer">Contact</Link>
          </div>
          <Link href="/contact" className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 cursor-pointer whitespace-nowrap">
            Get Quote
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Modern%20creative%20workspace%20with%20design%20tools%2C%20clean%20minimalist%20office%20environment%2C%20professional%20graphic%20design%20studio%20with%20natural%20lighting%2C%20contemporary%20furniture%20and%20artistic%20elements%2C%20sophisticated%20color%20palette&width=1920&height=1080&seq=hero-bg-001&orientation=landscape')`
        }}
      >
        <div className="text-center text-white max-w-4xl px-8">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Creative Design<br />
            <span className="text-gray-300">Solutions</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Transform your brand with exceptional graphic design that captures attention and drives results
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/portfolio" className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 cursor-pointer whitespace-nowrap">
              View Our Work
            </Link>
            <Link href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-900 cursor-pointer whitespace-nowrap">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer comprehensive graphic design solutions to elevate your brand and connect with your audience
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mb-6">
                <i className="ri-palette-line text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Brand Identity</h3>
              <p className="text-gray-600 mb-6">
                Complete brand identity packages including logos, color schemes, typography, and brand guidelines
              </p>
              <Link href="/services" className="text-gray-900 font-semibold hover:underline cursor-pointer">
                Learn More →
              </Link>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mb-6">
                <i className="ri-layout-line text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Print Design</h3>
              <p className="text-gray-600 mb-6">
                Professional print materials including brochures, flyers, business cards, and marketing collateral
              </p>
              <Link href="/services" className="text-gray-900 font-semibold hover:underline cursor-pointer">
                Learn More →
              </Link>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mb-6">
                <i className="ri-computer-line text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Digital Design</h3>
              <p className="text-gray-600 mb-6">
                Modern digital graphics for websites, social media, email campaigns, and online advertising
              </p>
              <Link href="/services" className="text-gray-900 font-semibold hover:underline cursor-pointer">
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Recent Work</h2>
            <p className="text-xl text-gray-600">
              Discover our latest design projects and creative solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20brand%20identity%20design%20showcase%20featuring%20modern%20logo%20design%2C%20business%20cards%2C%20letterheads%20and%20brand%20materials%20arranged%20aesthetically%20on%20clean%20white%20background&width=400&height=300&seq=portfolio-001&orientation=landscape"
                  alt="Brand Identity Project"
                  className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-semibold">View Project</p>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mt-4">TechFlow Brand Identity</h3>
              <p className="text-gray-600">Complete brand identity for tech startup</p>
            </div>

            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src="https://readdy.ai/api/search-image?query=Creative%20print%20design%20layout%20featuring%20elegant%20brochures%2C%20flyers%20and%20marketing%20materials%20with%20sophisticated%20typography%20and%20professional%20photography%20on%20neutral%20background&width=400&height=300&seq=portfolio-002&orientation=landscape"
                  alt="Print Design Project"
                  className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-semibold">View Project</p>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mt-4">Luxury Hotel Brochure</h3>
              <p className="text-gray-600">Premium print design for hospitality</p>
            </div>

            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src="https://readdy.ai/api/search-image?query=Modern%20digital%20design%20showcase%20displaying%20website%20graphics%2C%20social%20media%20templates%20and%20digital%20marketing%20materials%20with%20vibrant%20colors%20and%20contemporary%20design%20elements&width=400&height=300&seq=portfolio-003&orientation=landscape"
                  alt="Digital Design Project"
                  className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-semibold">View Project</p>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mt-4">E-commerce Campaign</h3>
              <p className="text-gray-600">Digital marketing graphics series</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio" className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 cursor-pointer whitespace-nowrap">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose Sarkin Kara?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                We combine creative excellence with strategic thinking to deliver designs that not only look great but drive real business results.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-check-line text-white"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Creative Excellence</h3>
                    <p className="text-gray-600">Award-winning designs that stand out in the marketplace</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-check-line text-white"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Strategic Approach</h3>
                    <p className="text-gray-600">Every design decision is backed by research and strategy</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-check-line text-white"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Turnaround</h3>
                    <p className="text-gray-600">Quick delivery without compromising on quality</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20graphic%20designer%20at%20work%20in%20modern%20studio%20environment%2C%20creative%20process%20in%20action%20with%20design%20tools%20and%20equipment%2C%20inspiring%20workspace%20with%20natural%20lighting%20and%20contemporary%20setup&width=600&height=400&seq=why-choose-001&orientation=landscape"
                alt="Design Process"
                className="w-full rounded-2xl shadow-lg object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Brand?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's create something amazing together. Get in touch for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 cursor-pointer whitespace-nowrap">
              Start Your Project
            </Link>
            <Link href="/portfolio" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-900 cursor-pointer whitespace-nowrap">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-['Pacifico'] mb-4">Sarkin Kara</h3>
              <p className="text-gray-400 mb-6">
                Creative graphic design solutions that elevate your brand and drive business growth.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer">
                  <i className="ri-facebook-fill text-white"></i>
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer">
                  <i className="ri-twitter-fill text-white"></i>
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer">
                  <i className="ri-instagram-fill text-white"></i>
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 cursor-pointer">
                  <i className="ri-linkedin-fill text-white"></i>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="/services" className="hover:text-white cursor-pointer">Brand Identity</Link></li>
                <li><Link href="/services" className="hover:text-white cursor-pointer">Print Design</Link></li>
                <li><Link href="/services" className="hover:text-white cursor-pointer">Digital Design</Link></li>
                <li><Link href="/services" className="hover:text-white cursor-pointer">Logo Design</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="/about" className="hover:text-white cursor-pointer">About Us</Link></li>
                <li><Link href="/portfolio" className="hover:text-white cursor-pointer">Portfolio</Link></li>
                <li><Link href="/contact" className="hover:text-white cursor-pointer">Contact</Link></li>
                <li><Link href="/contact" className="hover:text-white cursor-pointer">Get Quote</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-400">
                <li>info@sarkinkara.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Design Street<br />Creative District, NY 10001</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Sarkin Kara Graphic Design. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
