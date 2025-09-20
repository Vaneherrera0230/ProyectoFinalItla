/**
 * Página de Contacto - Formulario de contacto con mapa y información
 */

/**
 * Genera la página de contacto
 */
function generateContactoPage() {
  return `
        <section class="py-20 bg-background min-h-screen">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Header -->
                <div class="text-center mb-16">
                    <h1 class="font-display text-4xl md:text-5xl font-bold text-text mb-4">Contacto</h1>
                    <p class="text-xl text-text-muted max-w-2xl mx-auto">
                        Estamos aquí para ayudarte. Contáctanos para reservas, eventos especiales o cualquier consulta
                    </p>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <!-- Formulario de Contacto -->
                    <div class="bg-surface rounded-lg shadow-lg p-8">
                        <h2 class="font-display text-2xl font-semibold mb-6">Envíanos un Mensaje</h2>
                        
                        <form id="contact-form" class="space-y-6">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label for="contact-name" class="block text-sm font-medium text-text mb-2">Nombre *</label>
                                    <input type="text" id="contact-name" name="name" required
                                           class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                </div>
                                <div>
                                    <label for="contact-email" class="block text-sm font-medium text-text mb-2">Email *</label>
                                    <input type="email" id="contact-email" name="email" required
                                           class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                </div>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label for="contact-phone" class="block text-sm font-medium text-text mb-2">Teléfono</label>
                                    <input type="tel" id="contact-phone" name="phone"
                                           class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                </div>
                                <div>
                                    <label for="contact-subject" class="block text-sm font-medium text-text mb-2">Asunto *</label>
                                    <select id="contact-subject" name="subject" required
                                            class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                        <option value="">Seleccionar asunto</option>
                                        <option value="reservation">Reserva</option>
                                        <option value="event">Evento Privado</option>
                                        <option value="catering">Catering</option>
                                        <option value="complaint">Queja o Sugerencia</option>
                                        <option value="general">Consulta General</option>
                                        <option value="press">Prensa</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label for="contact-message" class="block text-sm font-medium text-text mb-2">Mensaje *</label>
                                <textarea id="contact-message" name="message" rows="6" required
                                          placeholder="Cuéntanos en qué podemos ayudarte..."
                                          class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"></textarea>
                            </div>

                            <!-- Checkbox de privacidad -->
                            <div class="flex items-start">
                                <input type="checkbox" id="privacy-consent" name="privacy" required
                                       class="mt-1 mr-3 text-primary focus:ring-primary">
                                <label for="privacy-consent" class="text-sm text-text-muted">
                                    Acepto la <a href="#" class="text-primary hover:underline">política de privacidad</a> 
                                    y el tratamiento de mis datos personales *
                                </label>
                            </div>

                            <button type="submit" 
                                    class="w-full bg-primary text-white py-3 px-6 rounded-lg hover:bg-secondary transition-colors duration-200 font-semibold">
                                Enviar Mensaje
                            </button>
                        </form>
                    </div>

                    <!-- Información de Contacto -->
                    <div class="space-y-8">
                        <!-- Información Principal -->
                        <div class="bg-surface rounded-lg shadow-lg p-6">
                            <h3 class="font-display text-xl font-semibold mb-6">Información de Contacto</h3>
                            
                            <div class="space-y-6">
                                <div class="flex items-start">
                                    <div class="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-text mb-1">Dirección</h4>
                                        <p class="text-text-muted">Calle Gourmet 123</p>
                                        <p class="text-text-muted">28001 Madrid, España</p>
                                        <a href="#" class="text-primary hover:underline text-sm mt-1 inline-block">Ver en Google Maps</a>
                                    </div>
                                </div>

                                <div class="flex items-start">
                                    <div class="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-text mb-1">Teléfono</h4>
                                        <p class="text-text-muted">+34 123 456 789</p>
                                        <p class="text-text-muted text-sm">Reservas: +34 123 456 790</p>
                                        <p class="text-text-muted text-sm">Eventos: +34 123 456 791</p>
                                    </div>
                                </div>

                                <div class="flex items-start">
                                    <div class="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-text mb-1">Email</h4>
                                        <p class="text-text-muted">info@saboresyestilo.com</p>
                                        <p class="text-text-muted text-sm">reservas@saboresyestilo.com</p>
                                        <p class="text-text-muted text-sm">eventos@saboresyestilo.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Horarios -->
                        <div class="bg-surface rounded-lg shadow-lg p-6">
                            <h3 class="font-display text-xl font-semibold mb-6">Horarios de Atención</h3>
                            
                            <div class="space-y-4">
                                <div class="flex justify-between items-center py-2 border-b border-border">
                                    <span class="font-medium">Lunes - Viernes</span>
                                    <span class="text-text-muted">12:00 - 23:00</span>
                                </div>
                                <div class="flex justify-between items-center py-2 border-b border-border">
                                    <span class="font-medium">Sábados</span>
                                    <span class="text-text-muted">11:00 - 24:00</span>
                                </div>
                                <div class="flex justify-between items-center py-2 border-b border-border">
                                    <span class="font-medium">Domingos</span>
                                    <span class="text-text-muted">11:00 - 23:00</span>
                                </div>
                                <div class="flex justify-between items-center py-2">
                                    <span class="font-medium">Cocina</span>
                                    <span class="text-text-muted">Cierra 1h antes</span>
                                </div>
                            </div>
                            
                            <div class="mt-6 p-4 bg-background rounded-lg">
                                <p class="text-sm text-text-muted">
                                    <strong>Nota:</strong> Los horarios pueden variar en días festivos. 
                                    Te recomendamos llamar para confirmar disponibilidad.
                                </p>
                            </div>
                        </div>

                        <!-- Redes Sociales -->
                        <div class="bg-surface rounded-lg shadow-lg p-6">
                            <h3 class="font-display text-xl font-semibold mb-6">Síguenos</h3>
                            
                            <div class="grid grid-cols-2 gap-4">
                                <a href="#" class="flex items-center p-3 border border-border rounded-lg hover:bg-background transition-colors duration-200">
                                    <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                                        <span class="text-white text-sm font-bold">f</span>
                                    </div>
                                    <span class="text-sm font-medium">Facebook</span>
                                </a>
                                
                                <a href="#" class="flex items-center p-3 border border-border rounded-lg hover:bg-background transition-colors duration-200">
                                    <div class="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center mr-3">
                                        <span class="text-white text-sm font-bold">📷</span>
                                    </div>
                                    <span class="text-sm font-medium">Instagram</span>
                                </a>
                                
                                <a href="#" class="flex items-center p-3 border border-border rounded-lg hover:bg-background transition-colors duration-200">
                                    <div class="w-8 h-8 bg-blue-400 rounded-lg flex items-center justify-center mr-3">
                                        <span class="text-white text-sm font-bold">T</span>
                                    </div>
                                    <span class="text-sm font-medium">Twitter</span>
                                </a>
                                
                                <a href="#" class="flex items-center p-3 border border-border rounded-lg hover:bg-background transition-colors duration-200">
                                    <div class="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center mr-3">
                                        <span class="text-white text-sm font-bold">▶</span>
                                    </div>
                                    <span class="text-sm font-medium">YouTube</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Mapa (Simulado) -->
                <div class="mt-16">
                    <div class="bg-surface rounded-lg shadow-lg overflow-hidden">
                        <div class="h-96 bg-gray-200 flex items-center justify-center relative">
                            <div class="text-center">
                                <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    </svg>
                                </div>
                                <h3 class="font-display text-xl font-semibold mb-2">Sabores y Estilo</h3>
                                <p class="text-text-muted">Calle Gourmet 123, Madrid</p>
                                <button class="mt-4 bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition-colors duration-200">
                                    Ver en Google Maps
                                </button>
                            </div>
                            
                            <!-- Overlay de carga del mapa -->
                            <div class="absolute inset-0 bg-black bg-opacity-10 flex items-center justify-center">
                                <div class="bg-white rounded-lg p-4 shadow-lg">
                                    <p class="text-sm text-text-muted">Mapa interactivo disponible en la versión completa</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Modal de Confirmación de Envío -->
        <div id="contact-success-modal" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden">
            <div class="flex items-center justify-center min-h-screen p-4">
                <div class="bg-surface rounded-lg max-w-md w-full p-6">
                    <div class="text-center">
                        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                        <h3 class="font-display text-xl font-semibold mb-2">¡Mensaje Enviado!</h3>
                        <p class="text-text-muted mb-6">
                            Gracias por contactarnos. Hemos recibido tu mensaje y te responderemos en un plazo máximo de 24 horas.
                        </p>
                        <button onclick="closeContactModal()" class="bg-primary text-white py-2 px-6 rounded-lg hover:bg-secondary transition-colors duration-200">
                            Cerrar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `
}

/**
 * Inicializa el formulario de contacto
 */
async function initializeContactForm() {
  console.log("[v0] Inicializando formulario de contacto...")

  const form = document.getElementById("contact-form")
  if (form) {
    form.addEventListener("submit", handleContactSubmit)
  }

  // Configurar validación en tiempo real
  setupContactValidation()
}

/**
 * Maneja el envío del formulario de contacto
 */
async function handleContactSubmit(event) {
  event.preventDefault()

  console.log("[v0] Procesando mensaje de contacto...")

  const formData = new FormData(event.target)
  const contactData = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    privacy: formData.get("privacy"),
  }

  // Validar datos
  if (!validateContactData(contactData)) {
    return
  }

  // Mostrar loading
  const submitBtn = event.target.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.textContent = "Enviando..."
  submitBtn.disabled = true

  try {
    // Simular envío a API
    await simulateContactAPI(contactData)

    // Mostrar confirmación
    showContactSuccess()

    // Limpiar formulario
    event.target.reset()
  } catch (error) {
    console.error("[v0] Error al enviar mensaje:", error)
    window.showNotification("❌ Error al enviar el mensaje. Por favor, intenta de nuevo.")
  } finally {
    submitBtn.textContent = originalText
    submitBtn.disabled = false
  }
}

/**
 * Valida los datos del formulario de contacto
 */
function validateContactData(data) {
  const errors = []

  if (!data.name?.trim()) errors.push("El nombre es requerido")
  if (!data.email?.trim() || !window.isValidEmail(data.email)) errors.push("Email válido es requerido")
  if (!data.subject) errors.push("El asunto es requerido")
  if (!data.message?.trim()) errors.push("El mensaje es requerido")
  if (!data.privacy) errors.push("Debes aceptar la política de privacidad")

  if (errors.length > 0) {
    window.showNotification("❌ " + errors.join(", "))
    return false
  }

  return true
}

/**
 * Simula llamada a API para enviar mensaje
 */
async function simulateContactAPI(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simular 98% de éxito
      if (Math.random() > 0.02) {
        resolve({
          id: "MSG-" + Date.now(),
          status: "sent",
          ...data,
        })
      } else {
        reject(new Error("Error del servidor"))
      }
    }, 1500)
  })
}

/**
 * Muestra el modal de éxito
 */
function showContactSuccess() {
  const modal = document.getElementById("contact-success-modal")
  if (modal) {
    modal.classList.remove("hidden")
    document.body.style.overflow = "hidden"
  }
}

/**
 * Cierra el modal de contacto
 */
function closeContactModal() {
  const modal = document.getElementById("contact-success-modal")
  if (modal) {
    modal.classList.add("hidden")
    document.body.style.overflow = "auto"
  }
}

/**
 * Configura validación en tiempo real para el formulario de contacto
 */
function setupContactValidation() {
  const inputs = document.querySelectorAll("#contact-form input, #contact-form select, #contact-form textarea")

  inputs.forEach((input) => {
    input.addEventListener("blur", validateContactField)
    input.addEventListener("input", clearContactFieldError)
  })
}

/**
 * Valida un campo individual del formulario de contacto
 */
function validateContactField(event) {
  const field = event.target
  const value = field.value.trim()
  let isValid = true
  let message = ""

  switch (field.name) {
    case "name":
      if (!value) {
        isValid = false
        message = "El nombre es requerido"
      }
      break
    case "email":
      if (!value) {
        isValid = false
        message = "El email es requerido"
      } else if (!window.isValidEmail(value)) {
        isValid = false
        message = "Formato de email inválido"
      }
      break
    case "subject":
      if (!value) {
        isValid = false
        message = "Selecciona un asunto"
      }
      break
    case "message":
      if (!value) {
        isValid = false
        message = "El mensaje es requerido"
      } else if (value.length < 10) {
        isValid = false
        message = "El mensaje debe tener al menos 10 caracteres"
      }
      break
  }

  showContactFieldValidation(field, isValid, message)
}

/**
 * Muestra validación visual en el campo de contacto
 */
function showContactFieldValidation(field, isValid, message) {
  // Remover clases previas
  field.classList.remove("border-red-500", "border-green-500")

  // Remover mensaje previo
  const existingMessage = field.parentNode.querySelector(".validation-message")
  if (existingMessage) {
    existingMessage.remove()
  }

  if (!isValid) {
    field.classList.add("border-red-500")
    const messageEl = document.createElement("p")
    messageEl.className = "validation-message text-red-500 text-xs mt-1"
    messageEl.textContent = message
    field.parentNode.appendChild(messageEl)
  } else if (field.value.trim()) {
    field.classList.add("border-green-500")
  }
}

/**
 * Limpia errores de validación del formulario de contacto
 */
function clearContactFieldError(event) {
  const field = event.target
  field.classList.remove("border-red-500")

  const message = field.parentNode.querySelector(".validation-message")
  if (message) {
    message.remove()
  }
}

// Exportar funciones globales
window.closeContactModal = closeContactModal
window.showNotification = (message) => {
  alert(message)
}
window.isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}
