import { useTheme } from './contexts/ThemeContext'
import { useDeepSpaceData } from './hooks/useDeepSpaceHook'
import { FeatureCard } from './components/FeatureCard'

function App() {
  const { theme, toggleTheme } = useTheme()
  const { slogan, stats, values, partners, services, testimonials } = useDeepSpaceData()

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 dark:bg-slate-50 dark:text-slate-900 transition-colors duration-300">
      {/* Navbar */}
      <nav className="bg-slate-800 dark:bg-slate-100 border-b border-slate-700 dark:border-slate-300 py-4 shadow-lg">
        <div className="container mx-auto max-w-6xl px-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">QuasarTech Ethiopia</h1>
          <div className="flex items-center space-x-6">
            <a href="#services" className="hover:text-purple-400 transition">Services</a>
            <a href="#about" className="hover:text-purple-400 transition">About</a>
            <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
            <button
              onClick={toggleTheme}
              className="rounded-lg border border-slate-600 px-3 py-1 text-sm hover:bg-slate-700 dark:border-slate-400 dark:hover:bg-slate-200"
            >
              {theme === 'deep-space' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-800 to-slate-900 dark:from-slate-100 dark:to-slate-200 py-20">
        <div className="container mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h2 className="text-5xl font-bold mb-4">{slogan}</h2>
            <p className="text-lg mb-6 text-slate-300 dark:text-slate-600">
              QuasarTech is Ethiopia's premier technology solutions provider, headquartered in Addis Ababa's ICT Park.
              We deliver innovative IoT, cloud, and digital transformation solutions, partnering with global leaders
              like AWS, Microsoft Azure, and Google Cloud to drive Ethiopia's tech revolution.
            </p>
            <a
              href="https://www.quasariot.com"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Visit QuasarIoT
            </a>
          </div>
          <div className="md:w-1/2">
            <img src="https://via.placeholder.com/600x400?text=IoT+Innovation" alt="IoT Technology" className="rounded-lg shadow-lg" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-800 dark:bg-slate-100">
        <div className="container mx-auto max-w-6xl px-4 grid gap-6 md:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">{item.value}</div>
              <div className="text-slate-400 dark:text-slate-600">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div key={index} className="bg-slate-800 dark:bg-slate-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                <h4 className="text-xl font-semibold mb-3">{service.title}</h4>
                <p className="text-slate-300 dark:text-slate-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 bg-slate-800 dark:bg-slate-100">
        <div className="container mx-auto max-w-6xl px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Technology Solutions</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((x) => (
              <FeatureCard key={x} title={x} description="Leading-edge solutions trusted by Ethiopian businesses and government." />
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <h3 className="text-2xl font-bold text-center mb-8">Trusted Partners</h3>
          <div className="flex flex-wrap justify-center gap-12">
            {partners.map((partner) => (
              <div key={partner.name} className="text-center">
                <img src={partner.logo} alt={partner.name} className="h-16 w-auto mb-4 grayscale hover:grayscale-0 transition" />
                <p className="text-sm text-slate-400 dark:text-slate-600">{partner.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-slate-800 dark:bg-slate-100">
        <div className="container mx-auto max-w-6xl px-4">
          <h3 className="text-3xl font-bold text-center mb-12">What Our Clients Say</h3>
          <div className="grid gap-8 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-slate-900 dark:bg-slate-50 p-6 rounded-lg shadow-lg">
                <p className="text-lg italic mb-4">"{testimonial.quote}"</p>
                <p className="font-semibold">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="bg-slate-800 dark:bg-slate-100 p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4">About QuasarTech Ethiopia</h3>
            <p className="text-slate-300 dark:text-slate-600">
              Based in Addis Ababa's ICT Park, QuasarTech is Ethiopia's leading technology solutions provider,
              specializing in IoT, cloud computing, and digital innovation. We empower businesses across
              agriculture, industry, and smart cities with scalable, secure, and cutting-edge technologies.
              Partnering with global giants, we bring world-class solutions to Ethiopia's growing tech ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-slate-800 dark:bg-slate-100">
        <div className="container mx-auto max-w-6xl px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Contact Us</h3>
          <div className="max-w-md mx-auto">
            <form className="space-y-4">
              <input type="text" placeholder="Name" className="w-full p-3 rounded-lg bg-slate-700 dark:bg-slate-200 text-slate-100 dark:text-slate-900" />
              <input type="email" placeholder="Email" className="w-full p-3 rounded-lg bg-slate-700 dark:bg-slate-200 text-slate-100 dark:text-slate-900" />
              <textarea placeholder="Message" rows="4" className="w-full p-3 rounded-lg bg-slate-700 dark:bg-slate-200 text-slate-100 dark:text-slate-900"></textarea>
              <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-8 text-center text-sm text-slate-400 dark:border-slate-300 dark:text-slate-500">
        <div className="container mx-auto max-w-6xl px-4">
          <p>© {new Date().getFullYear()} QuasarTech Ethiopia • Addis Ababa ICT Park</p>
          <div className="mt-4 space-x-6">
            <a href="#" className="hover:text-purple-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-purple-400 transition">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
