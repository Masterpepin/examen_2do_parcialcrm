"use client"

import { useState } from "react"

export default function Home() {
  const [formData, setFormData] = useState({
    nombre: "",
    whatsapp: "",
    interes: "",
    presupuesto: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const validateWhatsApp = (phone: string) => {
    // Remove all non-numeric characters
    const cleaned = phone.replace(/\D/g, "")
    
    // Check if it's a valid Mexican phone number (10 digits for local, 12 with +52)
    if (cleaned.length === 10) {
      return `+52${cleaned}`
    } else if (cleaned.length === 12 && cleaned.startsWith("52")) {
      return `+${cleaned}`
    } else if (cleaned.length === 13 && cleaned.startsWith("521")) {
      return `+${cleaned}`
    }
    
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Validate WhatsApp
    const validatedPhone = validateWhatsApp(formData.whatsapp)
    if (!validatedPhone) {
      setError("Por favor ingresa un número de WhatsApp válido de México (10 dígitos)")
      setLoading(false)
      return
    }

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          whatsapp: validatedPhone,
        }),
      })

      if (!response.ok) {
        throw new Error("Error al enviar el formulario")
      }

      setSuccess(true)
      setFormData({ nombre: "", whatsapp: "", interes: "", presupuesto: "" })
    } catch (err) {
      setError("Hubo un error al enviar tu información. Por favor intenta nuevamente.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900">
      {/* Navigation */}
      <nav className="bg-dark-900/50 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-white">MiAuto<span className="text-primary-500">MX</span></span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Comprar</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Vender</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Nosotros</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Contacto</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Encuentra el auto de tus <span className="text-primary-500">sueños</span> o vende el tuyo al mejor precio
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                La plataforma más confiable de México para comprar y vender autos de forma segura, rápida y transparente.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <div className="flex items-center text-gray-300">
                  <svg className="w-5 h-5 text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Verificación de vehículos</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <svg className="w-5 h-5 text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Pagos seguros</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <svg className="w-5 h-5 text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Soporte 24/7</span>
                </div>
              </div>
            </div>

            {/* Right Content - Form */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                {success ? "¡Gracias por tu interés!" : "Comienza ahora"}
              </h2>
              
              {success ? (
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-gray-300 mb-4">
                    Hemos recibido tu información. Un asesor se pondrá en contacto contigo pronto por WhatsApp.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                  >
                    Enviar otra solicitud
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-gray-300 mb-2">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      required
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      placeholder="Juan Pérez"
                    />
                  </div>

                  <div>
                    <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-300 mb-2">
                      WhatsApp *
                    </label>
                    <input
                      type="tel"
                      id="whatsapp"
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      placeholder="55 1234 5678"
                    />
                    <p className="text-xs text-gray-400 mt-1">Formato: 10 dígitos (ej. 55 1234 5678)</p>
                  </div>

                  <div>
                    <label htmlFor="interes" className="block text-sm font-medium text-gray-300 mb-2">
                      ¿Qué te interesa? *
                    </label>
                    <select
                      id="interes"
                      required
                      value={formData.interes}
                      onChange={(e) => setFormData({ ...formData, interes: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    >
                      <option value="" className="bg-dark-800">Selecciona una opción</option>
                      <option value="comprar" className="bg-dark-800">Quiero comprar un auto</option>
                      <option value="vender" className="bg-dark-800">Quiero vender mi auto</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="presupuesto" className="block text-sm font-medium text-gray-300 mb-2">
                      Presupuesto estimado *
                    </label>
                    <select
                      id="presupuesto"
                      required
                      value={formData.presupuesto}
                      onChange={(e) => setFormData({ ...formData, presupuesto: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    >
                      <option value="" className="bg-dark-800">Selecciona un rango</option>
                      <option value="menos_100k" className="bg-dark-800">Menos de $100,000 MXN</option>
                      <option value="100k_200k" className="bg-dark-800">$100,000 - $200,000 MXN</option>
                      <option value="200k_300k" className="bg-dark-800">$200,000 - $300,000 MXN</option>
                      <option value="300k_500k" className="bg-dark-800">$300,000 - $500,000 MXN</option>
                      <option value="500k_800k" className="bg-dark-800">$500,000 - $800,000 MXN</option>
                      <option value="mas_800k" className="bg-dark-800">Más de $800,000 MXN</option>
                    </select>
                  </div>

                  {error && (
                    <div className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded-lg text-sm">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-primary-800 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    {loading ? "Enviando..." : "Enviar solicitud"}
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    Al enviar este formulario aceptas nuestros términos y condiciones y política de privacidad.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      {/* Features Section */}
      <div className="bg-dark-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">¿Por qué elegir MiAutoMX?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">100% Seguro</h3>
              <p className="text-gray-400">Todos nuestros vehículos pasan por un riguroso proceso de verificación.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Proceso Rápido</h3>
              <p className="text-gray-400">Compra o vende tu auto en cuestión de días, no meses.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Atención Personalizada</h3>
              <p className="text-gray-400">Nuestros asesores te acompañan en todo el proceso por WhatsApp.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark-900 border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <span className="text-xl font-bold text-white">MiAuto<span className="text-primary-500">MX</span></span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 MiAutoMX. Todos los derechos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
