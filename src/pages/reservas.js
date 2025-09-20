/**
 * Página de Reservas - Sistema completo de reservas con validación y IA
 */

/**
 * Genera la página de reservas
 */
function generateReservasPage() {
  return `
        <section class="py-20 bg-background min-h-screen">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Header -->
                <div class="text-center mb-12">
                    <h1 class="font-display text-4xl md:text-5xl font-bold text-text mb-4">Reservar Mesa</h1>
                    <p class="text-xl text-text-muted max-w-2xl mx-auto">
                        Asegura tu lugar en Sabores y Estilo. Selecciona fecha, hora y déjanos preparar una experiencia inolvidable
                    </p>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <!-- Formulario de Reserva -->
                    <div class="bg-surface rounded-lg shadow-lg p-8">
                        <h2 class="font-display text-2xl font-semibold mb-6">Detalles de la Reserva</h2>
                        
                        <form id="reservation-form" class="space-y-6">
                            <!-- Información Personal -->
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label for="first-name" class="block text-sm font-medium text-text mb-2">Nombre *</label>
                                    <input type="text" id="first-name" name="firstName" required
                                           class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                </div>
                                <div>
                                    <label for="last-name" class="block text-sm font-medium text-text mb-2">Apellidos *</label>
                                    <input type="text" id="last-name" name="lastName" required
                                           class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                </div>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label for="email" class="block text-sm font-medium text-text mb-2">Email *</label>
                                    <input type="email" id="email" name="email" required
                                           class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                </div>
                                <div>
                                    <label for="phone" class="block text-sm font-medium text-text mb-2">Teléfono *</label>
                                    <input type="tel" id="phone" name="phone" required
                                           class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                </div>
                            </div>

                            <!-- Detalles de la Reserva -->
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label for="date" class="block text-sm font-medium text-text mb-2">Fecha *</label>
                                    <input type="date" id="date" name="date" required
                                           class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                </div>
                                <div>
                                    <label for="time" class="block text-sm font-medium text-text mb-2">Hora *</label>
                                    <select id="time" name="time" required
                                            class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                        <option value="">Seleccionar hora</option>
                                        <option value="12:00">12:00</option>
                                        <option value="12:30">12:30</option>
                                        <option value="13:00">13:00</option>
                                        <option value="13:30">13:30</option>
                                        <option value="14:00">14:00</option>
                                        <option value="14:30">14:30</option>
                                        <option value="19:00">19:00</option>
                                        <option value="19:30">19:30</option>
                                        <option value="20:00">20:00</option>
                                        <option value="20:30">20:30</option>
                                        <option value="21:00">21:00</option>
                                        <option value="21:30">21:30</option>
                                        <option value="22:00">22:00</option>
                                    </select>
                                </div>
                                <div>
                                    <label for="guests" class="block text-sm font-medium text-text mb-2">Comensales *</label>
                                    <select id="guests" name="guests" required
                                            class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                        <option value="">Número de personas</option>
                                        <option value="1">1 persona</option>
                                        <option value="2">2 personas</option>
                                        <option value="3">3 personas</option>
                                        <option value="4">4 personas</option>
                                        <option value="5">5 personas</option>
                                        <option value="6">6 personas</option>
                                        <option value="7">7 personas</option>
                                        <option value="8">8 personas</option>
                                        <option value="9+">9+ personas</option>
                                    </select>
                                </div>
                            </div>

                            <!-- Preferencias Especiales -->
                            <div>
                                <label for="preferences" class="block text-sm font-medium text-text mb-2">Preferencias Especiales</label>
                                <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                                    <label class="flex items-center">
                                        <input type="checkbox" name="preferences" value="vegetarian" class="mr-2 text-primary focus:ring-primary">
                                        <span class="text-sm">Vegetariano</span>
                                    </label>
                                    <label class="flex items-center">
                                        <input type="checkbox" name="preferences" value="vegan" class="mr-2 text-primary focus:ring-primary">
                                        <span class="text-sm">Vegano</span>
                                    </label>
                                    <label class="flex items-center">
                                        <input type="checkbox" name="preferences" value="gluten-free" class="mr-2 text-primary focus:ring-primary">
                                        <span class="text-sm">Sin Gluten</span>
                                    </label>
                                    <label class="flex items-center">
                                        <input type="checkbox" name="preferences" value="birthday" class="mr-2 text-primary focus:ring-primary">
                                        <span class="text-sm">Cumpleaños</span>
                                    </label>
                                    <label class="flex items-center">
                                        <input type="checkbox" name="preferences" value="anniversary" class="mr-2 text-primary focus:ring-primary">
                                        <span class="text-sm">Aniversario</span>
                                    </label>
                                    <label class="flex items-center">
                                        <input type="checkbox" name="preferences" value="business" class="mr-2 text-primary focus:ring-primary">
                                        <span class="text-sm">Cena de Negocios</span>
                                    </label>
                                </div>
                            </div>

                            <!-- Comentarios Adicionales -->
                            <div>
                                <label for="comments" class="block text-sm font-medium text-text mb-2">Comentarios Adicionales</label>
                                <textarea id="comments" name="comments" rows="4" placeholder="Alergias, solicitudes especiales, etc."
                                          class="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"></textarea>
                            </div>

                            <!-- Botones de Acción -->
                            <div class="flex flex-col sm:flex-row gap-4">
                                <button type="button" id="ai-suggest-btn" 
                                        class="flex-1 bg-secondary text-white py-3 px-6 rounded-lg hover:bg-primary transition-colors duration-200 font-semibold">
                                    🤖 Sugerencias IA
                                </button>
                                <button type="submit" 
                                        class="flex-1 bg-primary text-white py-3 px-6 rounded-lg hover:bg-secondary transition-colors duration-200 font-semibold">
                                    Confirmar Reserva
                                </button>
                            </div>
                        </form>
                    </div>

                    <!-- Información del Restaurante y Disponibilidad -->
                    <div class="space-y-8">
                        <!-- Disponibilidad en Tiempo Real -->
                        <div class="bg-surface rounded-lg shadow-lg p-6">
                            <h3 class="font-display text-xl font-semibold mb-4">Disponibilidad Hoy</h3>
                            <div id="availability-grid" class="grid grid-cols-4 gap-2">
                                <!-- Se llenará dinámicamente -->
                            </div>
                            <p class="text-sm text-text-muted mt-4">
                                <span class="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>Disponible
                                <span class="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-2 ml-4"></span>Pocas mesas
                                <span class="inline-block w-3 h-3 bg-red-500 rounded-full mr-2 ml-4"></span>Completo
                            </p>
                        </div>

                        <!-- Información del Restaurante -->
                        <div class="bg-surface rounded-lg shadow-lg p-6">
                            <h3 class="font-display text-xl font-semibold mb-4">Información del Restaurante</h3>
                            <div class="space-y-4">
                                <div class="flex items-start">
                                    <svg class="w-5 h-5 text-primary mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    </svg>
                                    <div>
                                        <p class="font-medium">Dirección</p>
                                        <p class="text-text-muted">Calle Gourmet 123, Ciudad</p>
                                    </div>
                                </div>
                                
                                <div class="flex items-start">
                                    <svg class="w-5 h-5 text-primary mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                    </svg>
                                    <div>
                                        <p class="font-medium">Teléfono</p>
                                        <p class="text-text-muted">+34 123 456 789</p>
                                    </div>
                                </div>
                                
                                <div class="flex items-start">
                                    <svg class="w-5 h-5 text-primary mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                    <div>
                                        <p class="font-medium">Horarios</p>
                                        <p class="text-text-muted text-sm">
                                            Lun - Vie: 12:00 - 23:00<br>
                                            Sáb - Dom: 11:00 - 24:00
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Políticas de Reserva -->
                        <div class="bg-surface rounded-lg shadow-lg p-6">
                            <h3 class="font-display text-xl font-semibold mb-4">Políticas de Reserva</h3>
                            <ul class="space-y-2 text-sm text-text-muted">
                                <li class="flex items-start">
                                    <span class="text-primary mr-2">•</span>
                                    Las reservas se pueden cancelar hasta 2 horas antes
                                </li>
                                <li class="flex items-start">
                                    <span class="text-primary mr-2">•</span>
                                    Mesa reservada por 15 minutos de cortesía
                                </li>
                                <li class="flex items-start">
                                    <span class="text-primary mr-2">•</span>
                                    Grupos de 9+ personas requieren confirmación telefónica
                                </li>
                                <li class="flex items-start">
                                    <span class="text-primary mr-2">•</span>
                                    Menú degustación disponible con reserva previa
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Modal de Confirmación -->
        <div id="confirmation-modal" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden">
            <div class="flex items-center justify-center min-h-screen p-4">
                <div class="bg-surface rounded-lg max-w-md w-full p-6">
                    <div class="text-center">
                        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                        <h3 class="font-display text-xl font-semibold mb-2">¡Reserva Confirmada!</h3>
                        <div id="confirmation-details" class="text-text-muted mb-6">
                            <!-- Detalles se llenarán dinámicamente -->
                        </div>
                        <p class="text-sm text-text-muted mb-6">
                            Hemos enviado un email de confirmación con todos los detalles de tu reserva.
                        </p>
                        <div class="flex gap-3">
                            <button onclick="closeConfirmationModal()" class="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200">
                                Cerrar
                            </button>
                            <button onclick="navigateToPage('menu')" class="flex-1 bg-primary text-white py-2 px-4 rounded-lg hover:bg-secondary transition-colors duration-200">
                                Ver Menú
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
}

/**
 * Inicializa el sistema de reservas
 */
async function initializeReservationSystem() {
  console.log("[v0] Inicializando sistema de reservas...")

  // Configurar fecha mínima (hoy)
  const dateInput = document.getElementById("date")
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0]
    dateInput.min = today
    dateInput.value = today
  }

  // Cargar disponibilidad inicial
  await loadAvailability()

  // Configurar event listeners
  setupReservationListeners()
}

/**
 * Configura los event listeners para el sistema de reservas
 */
function setupReservationListeners() {
  const form = document.getElementById("reservation-form")
  const dateInput = document.getElementById("date")
  const aiSuggestBtn = document.getElementById("ai-suggest-btn")

  // Envío del formulario
  form?.addEventListener("submit", handleReservationSubmit)

  // Cambio de fecha para actualizar disponibilidad
  dateInput?.addEventListener("change", loadAvailability)

  // Sugerencias de IA
  aiSuggestBtn?.addEventListener("click", showAISuggestions)

  // Validación en tiempo real
  setupRealTimeValidation()
}

/**
 * Maneja el envío del formulario de reserva
 */
async function handleReservationSubmit(event) {
  event.preventDefault()

  console.log("[v0] Procesando reserva...")

  const formData = new FormData(event.target)
  const reservationData = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    date: formData.get("date"),
    time: formData.get("time"),
    guests: formData.get("guests"),
    preferences: formData.getAll("preferences"),
    comments: formData.get("comments"),
  }

  // Validar datos
  if (!validateReservationData(reservationData)) {
    return
  }

  // Mostrar loading
  const submitBtn = event.target.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.textContent = "Procesando..."
  submitBtn.disabled = true

  try {
    // Simular envío a API
    await simulateReservationAPI(reservationData)

    // Mostrar confirmación
    showReservationConfirmation(reservationData)

    // Limpiar formulario
    event.target.reset()
  } catch (error) {
    console.error("[v0] Error al procesar reserva:", error)
    window.showNotification("❌ Error al procesar la reserva. Por favor, intenta de nuevo.")
  } finally {
    submitBtn.textContent = originalText
    submitBtn.disabled = false
  }
}

/**
 * Valida los datos de la reserva
 */
function validateReservationData(data) {
  const errors = []

  // Validaciones básicas
  if (!data.firstName?.trim()) errors.push("El nombre es requerido")
  if (!data.lastName?.trim()) errors.push("Los apellidos son requeridos")
  if (!data.email?.trim() || !isValidEmail(data.email)) errors.push("Email válido es requerido")
  if (!data.phone?.trim()) errors.push("El teléfono es requerido")
  if (!data.date) errors.push("La fecha es requerida")
  if (!data.time) errors.push("La hora es requerida")
  if (!data.guests) errors.push("El número de comensales es requerido")

  // Validar fecha no sea en el pasado
  const selectedDate = new Date(data.date)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  if (selectedDate < today) {
    errors.push("No se pueden hacer reservas para fechas pasadas")
  }

  // Mostrar errores si los hay
  if (errors.length > 0) {
    window.showNotification("❌ " + errors.join(", "))
    return false
  }

  return true
}

/**
 * Valida formato de email
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Simula llamada a API para crear reserva
 */
async function simulateReservationAPI(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simular 95% de éxito
      if (Math.random() > 0.05) {
        resolve({
          id: "RES-" + Date.now(),
          status: "confirmed",
          ...data,
        })
      } else {
        reject(new Error("Error del servidor"))
      }
    }, 2000)
  })
}

/**
 * Muestra la confirmación de reserva
 */
function showReservationConfirmation(data) {
  const modal = document.getElementById("confirmation-modal")
  const details = document.getElementById("confirmation-details")

  if (!modal || !details) return

  const formattedDate = new Date(data.date).toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  details.innerHTML = `
        <div class="space-y-2 text-left">
            <p><strong>Nombre:</strong> ${data.firstName} ${data.lastName}</p>
            <p><strong>Fecha:</strong> ${formattedDate}</p>
            <p><strong>Hora:</strong> ${data.time}</p>
            <p><strong>Comensales:</strong> ${data.guests} ${data.guests === "1" ? "persona" : "personas"}</p>
            <p><strong>Email:</strong> ${data.email}</p>
        </div>
    `

  modal.classList.remove("hidden")
  document.body.style.overflow = "hidden"
}

/**
 * Cierra el modal de confirmación
 */
function closeConfirmationModal() {
  const modal = document.getElementById("confirmation-modal")
  modal?.classList.add("hidden")
  document.body.style.overflow = "auto"
}

/**
 * Carga la disponibilidad para la fecha seleccionada
 */
async function loadAvailability() {
  const dateInput = document.getElementById("date")
  const availabilityGrid = document.getElementById("availability-grid")

  if (!dateInput || !availabilityGrid) return

  const selectedDate = dateInput.value
  if (!selectedDate) return

  console.log(`[v0] Cargando disponibilidad para ${selectedDate}...`)

  // Simular carga de disponibilidad
  const timeSlots = [
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
    "21:30",
    "22:00",
  ]

  availabilityGrid.innerHTML = timeSlots
    .map((time) => {
      // Simular disponibilidad aleatoria
      const availability = Math.random()
      let status, bgColor, textColor

      if (availability > 0.7) {
        status = "available"
        bgColor = "bg-green-100"
        textColor = "text-green-800"
      } else if (availability > 0.3) {
        status = "limited"
        bgColor = "bg-yellow-100"
        textColor = "text-yellow-800"
      } else {
        status = "full"
        bgColor = "bg-red-100"
        textColor = "text-red-800"
      }

      return `
            <div class="text-center p-2 rounded-lg ${bgColor} ${textColor} text-xs font-medium">
                ${time}
            </div>
        `
    })
    .join("")
}

/**
 * Muestra sugerencias de IA para la reserva
 */
async function showAISuggestions() {
  console.log("[v0] Generando sugerencias de IA...")

  const btn = document.getElementById("ai-suggest-btn")
  const originalText = btn.textContent
  btn.textContent = "🤖 Analizando..."
  btn.disabled = true

  setTimeout(() => {
    // Simular análisis de IA
    const suggestions = generateAISuggestions()
    showSuggestionsModal(suggestions)

    btn.textContent = originalText
    btn.disabled = false
  }, 2000)
}

/**
 * Genera sugerencias basadas en IA
 */
function generateAISuggestions() {
  const currentHour = new Date().getHours()
  const isWeekend = [0, 6].includes(new Date().getDay())

  const suggestions = []

  // Sugerencias de horario
  if (currentHour < 14) {
    suggestions.push({
      type: "time",
      title: "Horario Recomendado",
      message: "Para una experiencia más tranquila, te recomendamos reservar entre 13:00-14:00 o 20:00-21:00",
      icon: "🕐",
    })
  }

  // Sugerencias de día
  if (isWeekend) {
    suggestions.push({
      type: "day",
      title: "Día Alternativo",
      message: "Los martes y miércoles suelen tener mejor disponibilidad y ambiente más íntimo",
      icon: "📅",
    })
  }

  // Sugerencias de menú
  suggestions.push({
    type: "menu",
    title: "Recomendación del Chef",
    message: "Basado en la temporada, te sugerimos probar nuestro menú degustación de otoño",
    icon: "👨‍🍳",
  })

  // Sugerencias de experiencia
  const guestsInput = document.getElementById("guests")
  const guestCount = Number.parseInt(guestsInput?.value || "2")

  if (guestCount >= 4) {
    suggestions.push({
      type: "experience",
      title: "Mesa Especial",
      message: "Para grupos grandes, recomendamos nuestra mesa redonda con vista al jardín",
      icon: "🌿",
    })
  }

  return suggestions
}

/**
 * Muestra el modal de sugerencias
 */
function showSuggestionsModal(suggestions) {
  // Crear modal dinámicamente
  const modal = document.createElement("div")
  modal.className = "fixed inset-0 bg-black bg-opacity-50 z-50"
  modal.innerHTML = `
        <div class="flex items-center justify-center min-h-screen p-4">
            <div class="bg-surface rounded-lg max-w-lg w-full p-6">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="font-display text-xl font-semibold">🤖 Sugerencias Personalizadas</h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-text-muted hover:text-text">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                
                <div class="space-y-4">
                    ${suggestions
                      .map(
                        (suggestion) => `
                        <div class="border border-border rounded-lg p-4">
                            <div class="flex items-start">
                                <span class="text-2xl mr-3">${suggestion.icon}</span>
                                <div>
                                    <h4 class="font-semibold mb-1">${suggestion.title}</h4>
                                    <p class="text-text-muted text-sm">${suggestion.message}</p>
                                </div>
                            </div>
                        </div>
                    `,
                      )
                      .join("")}
                </div>
                
                <div class="mt-6 text-center">
                    <button onclick="this.closest('.fixed').remove()" class="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition-colors duration-200">
                        Entendido
                    </button>
                </div>
            </div>
        </div>
    `

  document.body.appendChild(modal)
  document.body.style.overflow = "hidden"

  // Auto-remove después de 10 segundos
  setTimeout(() => {
    if (document.body.contains(modal)) {
      modal.remove()
      document.body.style.overflow = "auto"
    }
  }, 10000)
}

/**
 * Configura validación en tiempo real
 */
function setupRealTimeValidation() {
  const inputs = document.querySelectorAll("#reservation-form input, #reservation-form select")

  inputs.forEach((input) => {
    input.addEventListener("blur", validateField)
    input.addEventListener("input", clearFieldError)
  })
}

/**
 * Valida un campo individual
 */
function validateField(event) {
  const field = event.target
  const value = field.value.trim()
  let isValid = true
  let message = ""

  switch (field.name) {
    case "firstName":
    case "lastName":
      if (!value) {
        isValid = false
        message = "Este campo es requerido"
      }
      break
    case "email":
      if (!value) {
        isValid = false
        message = "El email es requerido"
      } else if (!isValidEmail(value)) {
        isValid = false
        message = "Formato de email inválido"
      }
      break
    case "phone":
      if (!value) {
        isValid = false
        message = "El teléfono es requerido"
      }
      break
  }

  showFieldValidation(field, isValid, message)
}

/**
 * Muestra validación visual en el campo
 */
function showFieldValidation(field, isValid, message) {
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
 * Limpia errores de validación
 */
function clearFieldError(event) {
  const field = event.target
  field.classList.remove("border-red-500")

  const message = field.parentNode.querySelector(".validation-message")
  if (message) {
    message.remove()
  }
}

// Exportar funciones globales
window.closeConfirmationModal = closeConfirmationModal
window.showNotification = (message) => {
  alert(message)
}
