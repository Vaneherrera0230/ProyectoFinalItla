/**
 * Integración completa de IA en la aplicación del restaurante
 * Conecta el motor de recomendaciones con la interfaz de usuario
 */

class AIIntegration {
  constructor() {
    this.aiEngine = null
    this.userProfile = this.loadUserProfile()
    this.isInitialized = false

    // Inicializar cuando el DOM esté listo
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.initialize())
    } else {
      this.initialize()
    }
  }

  /**
   * Inicializa la integración de IA
   */
  async initialize() {
    console.log("[v0] Inicializando integración de IA...")

    try {
      // Esperar a que el motor de IA esté disponible
      await this.waitForAIEngine()

      // Configurar event listeners
      this.setupEventListeners()

      // Inicializar componentes de IA en la UI
      this.initializeAIComponents()

      this.isInitialized = true
      console.log("[v0] Integración de IA completada")
    } catch (error) {
      console.error("[v0] Error al inicializar integración de IA:", error)
    }
  }

  /**
   * Espera a que el motor de IA esté disponible
   */
  async waitForAIEngine() {
    return new Promise((resolve) => {
      const checkEngine = () => {
        if (window.aiRecommendationEngine && window.aiRecommendationEngine.isModelLoaded) {
          this.aiEngine = window.aiRecommendationEngine
          resolve()
        } else {
          setTimeout(checkEngine, 500)
        }
      }
      checkEngine()
    })
  }

  /**
   * Configura event listeners para funcionalidades de IA
   */
  setupEventListeners() {
    // Botón de sugerencias IA en reservas
    document.addEventListener("click", (e) => {
      if (e.target.id === "ai-suggest-btn" || e.target.closest("#ai-suggest-btn")) {
        this.handleAISuggestions(e)
      }
    })

    // Análisis de preferencias en el menú
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("menu-item") || e.target.closest(".menu-item")) {
        this.trackMenuInteraction(e)
      }
    })

    // Recomendaciones personalizadas
    document.addEventListener("click", (e) => {
      if (e.target.id === "get-recommendations" || e.target.closest("#get-recommendations")) {
        this.showPersonalizedRecommendations(e)
      }
    })
  }

  /**
   * Inicializa componentes de IA en la interfaz
   */
  initializeAIComponents() {
    // Añadir widget de recomendaciones a la página principal
    this.addRecommendationsWidget()

    // Añadir análisis de preferencias al menú
    this.addPreferenceAnalysis()

    // Añadir asistente virtual
    this.addVirtualAssistant()
  }

  /**
   * Añade widget de recomendaciones personalizadas
   */
  addRecommendationsWidget() {
    const homeContent = document.querySelector('[data-page="home"]')
    if (!homeContent) return

    const widgetHTML = `
      <section class="py-16 bg-gradient-to-r from-[var(--background)] to-[var(--surface)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl md:text-4xl font-bold text-[var(--text)] mb-4">
              🤖 Recomendaciones Personalizadas
            </h2>
            <p class="text-xl text-[var(--text-muted)] max-w-2xl mx-auto">
              Nuestra IA analiza tus preferencias para sugerirte los platos perfectos
            </p>
          </div>
          
          <div class="bg-[var(--surface)] rounded-lg shadow-lg p-8">
            <div id="ai-recommendations-container" class="space-y-6">
              <div class="text-center">
                <button id="get-recommendations" class="bg-[var(--primary)] text-white px-8 py-3 rounded-lg hover:bg-[var(--secondary)] transition-colors duration-200 font-semibold">
                  Obtener Recomendaciones IA
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `

    // Insertar después de la sección hero
    const heroSection = homeContent.querySelector("section")
    if (heroSection && heroSection.nextSibling) {
      heroSection.insertAdjacentHTML("afterend", widgetHTML)
    }
  }

  /**
   * Añade análisis de preferencias al menú
   */
  addPreferenceAnalysis() {
    // Se añadirá cuando se cargue la página del menú
    document.addEventListener("pageLoaded", (e) => {
      if (e.detail.page === "menu") {
        this.enhanceMenuWithAI()
      }
    })
  }

  /**
   * Mejora el menú con funcionalidades de IA
   */
  enhanceMenuWithAI() {
    const menuContainer = document.querySelector("#menu-container")
    if (!menuContainer) return

    // Añadir botón de análisis de preferencias
    const analysisButton = document.createElement("div")
    analysisButton.className = "mb-8 text-center"
    analysisButton.innerHTML = `
      <button id="analyze-preferences" class="bg-[var(--secondary)] text-white px-6 py-3 rounded-lg hover:bg-[var(--primary)] transition-colors duration-200 font-semibold">
        🧠 Analizar Mis Preferencias
      </button>
    `

    menuContainer.insertBefore(analysisButton, menuContainer.firstChild)

    // Event listener para análisis de preferencias
    document.getElementById("analyze-preferences")?.addEventListener("click", () => {
      this.analyzeUserPreferences()
    })
  }

  /**
   * Añade asistente virtual flotante
   */
  addVirtualAssistant() {
    const assistantHTML = `
      <div id="ai-assistant" class="fixed bottom-6 right-6 z-40">
        <button id="assistant-toggle" class="bg-[var(--primary)] text-white w-14 h-14 rounded-full shadow-lg hover:bg-[var(--secondary)] transition-all duration-200 flex items-center justify-center">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
          </svg>
        </button>
        
        <div id="assistant-chat" class="hidden absolute bottom-16 right-0 w-80 bg-[var(--surface)] rounded-lg shadow-xl border border-[var(--border)]">
          <div class="p-4 border-b border-[var(--border)]">
            <h3 class="font-semibold text-[var(--text)]">🤖 Asistente IA</h3>
            <p class="text-sm text-[var(--text-muted)]">¿En qué puedo ayudarte?</p>
          </div>
          
          <div id="chat-messages" class="p-4 h-64 overflow-y-auto space-y-3">
            <div class="bg-[var(--background)] p-3 rounded-lg">
              <p class="text-sm">¡Hola! Soy tu asistente personal. Puedo ayudarte con recomendaciones de platos, información nutricional y sugerencias personalizadas.</p>
            </div>
          </div>
          
          <div class="p-4 border-t border-[var(--border)]">
            <div class="flex space-x-2">
              <input type="text" id="chat-input" placeholder="Escribe tu pregunta..." class="flex-1 px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]">
              <button id="send-message" class="bg-[var(--primary)] text-white px-4 py-2 rounded-lg hover:bg-[var(--secondary)] transition-colors duration-200">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `

    document.body.insertAdjacentHTML("beforeend", assistantHTML)

    // Configurar asistente virtual
    this.setupVirtualAssistant()
  }

  /**
   * Configura el asistente virtual
   */
  setupVirtualAssistant() {
    const toggle = document.getElementById("assistant-toggle")
    const chat = document.getElementById("assistant-chat")
    const input = document.getElementById("chat-input")
    const sendBtn = document.getElementById("send-message")

    toggle?.addEventListener("click", () => {
      chat?.classList.toggle("hidden")
    })

    sendBtn?.addEventListener("click", () => {
      this.sendChatMessage()
    })

    input?.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.sendChatMessage()
      }
    })
  }

  /**
   * Maneja sugerencias de IA para reservas
   */
  async handleAISuggestions(event) {
    event.preventDefault()

    const button = event.target.closest("#ai-suggest-btn")
    if (!button) return

    const originalText = button.textContent
    button.textContent = "🤖 Analizando..."
    button.disabled = true

    try {
      // Obtener datos del formulario de reserva
      const formData = this.getReservationFormData()

      // Generar perfil de usuario para la ocasión
      const contextProfile = this.createContextualProfile(formData)

      // Obtener recomendaciones de IA
      const recommendations = await this.aiEngine.getPersonalizedRecommendations(contextProfile)

      // Mostrar sugerencias
      this.showAISuggestionsModal(recommendations, formData)
    } catch (error) {
      console.error("[v0] Error al generar sugerencias IA:", error)
      this.showErrorMessage("No se pudieron generar sugerencias en este momento")
    } finally {
      button.textContent = originalText
      button.disabled = false
    }
  }

  /**
   * Obtiene datos del formulario de reserva
   */
  getReservationFormData() {
    const form = document.getElementById("reservation-form")
    if (!form) return {}

    const formData = new FormData(form)
    return {
      guests: Number.parseInt(formData.get("guests")) || 2,
      date: formData.get("date"),
      time: formData.get("time"),
      preferences: formData.getAll("preferences"),
      comments: formData.get("comments"),
    }
  }

  /**
   * Crea perfil contextual para recomendaciones
   */
  createContextualProfile(formData) {
    const now = new Date()
    const reservationDate = new Date(formData.date + "T" + formData.time)

    return {
      ...this.userProfile,
      partySize: formData.guests,
      isSpecialOccasion: formData.preferences.includes("birthday") || formData.preferences.includes("anniversary"),
      isBusiness: formData.preferences.includes("business"),
      vegetarian: formData.preferences.includes("vegetarian"),
      vegan: formData.preferences.includes("vegan"),
      glutenFree: formData.preferences.includes("gluten-free"),
      reservationHour: reservationDate.getHours(),
      isWeekend: [0, 6].includes(reservationDate.getDay()),
      weatherTemp: 20, // Se podría integrar con API del clima
      budget: formData.guests * 35, // Estimación basada en número de comensales
    }
  }

  /**
   * Muestra modal con sugerencias de IA
   */
  showAISuggestionsModal(recommendations, formData) {
    const modal = document.createElement("div")
    modal.className = "fixed inset-0 bg-black bg-opacity-50 z-50"
    modal.innerHTML = `
      <div class="flex items-center justify-center min-h-screen p-4">
        <div class="bg-[var(--surface)] rounded-lg max-w-2xl w-full p-6 max-h-[80vh] overflow-y-auto">
          <div class="flex justify-between items-center mb-6">
            <h3 class="font-display text-2xl font-semibold text-[var(--text)]">🤖 Sugerencias Personalizadas</h3>
            <button onclick="this.closest('.fixed').remove()" class="text-[var(--text-muted)] hover:text-[var(--text)]">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          
          <div class="mb-6 p-4 bg-[var(--background)] rounded-lg">
            <h4 class="font-semibold mb-2">Análisis de tu reserva:</h4>
            <p class="text-sm text-[var(--text-muted)]">
              ${formData.guests} ${formData.guests === 1 ? "persona" : "personas"} • 
              ${formData.time} • 
              ${formData.preferences.length > 0 ? formData.preferences.join(", ") : "Sin preferencias especiales"}
            </p>
          </div>
          
          <div class="space-y-4">
            ${recommendations
              .map(
                (rec) => `
              <div class="border border-[var(--border)] rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                <div class="flex justify-between items-start mb-2">
                  <h4 class="font-semibold text-[var(--text)]">${rec.name}</h4>
                  <span class="text-sm font-medium text-[var(--primary)]">${rec.confidence}% match</span>
                </div>
                <p class="text-sm text-[var(--text-muted)] mb-3">${rec.reasoning}</p>
                <div class="flex justify-between items-center">
                  <span class="text-lg font-semibold text-[var(--primary)]">€${rec.price}</span>
                  <div class="flex space-x-2">
                    ${Object.entries(rec.matchFactors)
                      .map(
                        ([factor, score]) => `
                      <div class="text-xs">
                        <span class="capitalize">${factor}:</span>
                        <span class="font-medium">${score}%</span>
                      </div>
                    `,
                      )
                      .join("")}
                  </div>
                </div>
              </div>
            `,
              )
              .join("")}
          </div>
          
          <div class="mt-6 text-center">
            <button onclick="this.closest('.fixed').remove()" class="bg-[var(--primary)] text-white px-6 py-2 rounded-lg hover:bg-[var(--secondary)] transition-colors duration-200">
              Perfecto, gracias
            </button>
          </div>
        </div>
      </div>
    `

    document.body.appendChild(modal)

    // Auto-remove después de 30 segundos
    setTimeout(() => {
      if (document.body.contains(modal)) {
        modal.remove()
      }
    }, 30000)
  }

  /**
   * Rastrea interacciones del usuario con el menú
   */
  async trackMenuInteraction(event) {
    const menuItem = event.target.closest(".menu-item")
    if (!menuItem) return

    const dishId = menuItem.dataset.dishId
    const action = event.target.classList.contains("like-btn")
      ? "liked"
      : event.target.classList.contains("order-btn")
        ? "ordered"
        : "viewed"

    console.log(`[v0] Rastreando interacción: ${action} para plato ${dishId}`)

    // Aprender de la interacción
    if (this.aiEngine && dishId) {
      await this.aiEngine.learnFromUserInteraction(this.userProfile, Number.parseInt(dishId), action)
    }

    // Actualizar perfil de usuario
    this.updateUserProfile(dishId, action)
  }

  /**
   * Muestra recomendaciones personalizadas
   */
  async showPersonalizedRecommendations(event) {
    event.preventDefault()

    const button = event.target.closest("#get-recommendations")
    if (!button) return

    const container = document.getElementById("ai-recommendations-container")
    if (!container) return

    // Mostrar loading
    container.innerHTML = `
      <div class="text-center py-8">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary)] mx-auto mb-4"></div>
        <p class="text-[var(--text-muted)]">Analizando tus preferencias...</p>
      </div>
    `

    try {
      // Obtener recomendaciones personalizadas
      const recommendations = await this.aiEngine.getPersonalizedRecommendations(this.userProfile)

      // Mostrar recomendaciones
      this.displayRecommendations(container, recommendations)
    } catch (error) {
      console.error("[v0] Error al obtener recomendaciones:", error)
      container.innerHTML = `
        <div class="text-center py-8">
          <p class="text-red-500">Error al generar recomendaciones. Por favor, intenta de nuevo.</p>
        </div>
      `
    }
  }

  /**
   * Muestra recomendaciones en el contenedor
   */
  displayRecommendations(container, recommendations) {
    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${recommendations
          .map(
            (rec) => `
          <div class="bg-white rounded-lg shadow-md overflow-hidden hover-lift">
            <div class="p-6">
              <div class="flex justify-between items-start mb-3">
                <h3 class="font-display text-lg font-semibold text-[var(--text)]">${rec.name}</h3>
                <span class="bg-[var(--primary)] text-white text-xs px-2 py-1 rounded-full">${rec.confidence}%</span>
              </div>
              <p class="text-sm text-[var(--text-muted)] mb-4">${rec.reasoning}</p>
              <div class="flex justify-between items-center">
                <span class="text-xl font-bold text-[var(--primary)]">€${rec.price}</span>
                <button class="bg-[var(--secondary)] text-white px-4 py-2 rounded-lg hover:bg-[var(--primary)] transition-colors duration-200 text-sm">
                  Ver Detalles
                </button>
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
      
      <div class="text-center mt-8">
        <button id="refresh-recommendations" class="bg-[var(--primary)] text-white px-6 py-3 rounded-lg hover:bg-[var(--secondary)] transition-colors duration-200">
          🔄 Nuevas Recomendaciones
        </button>
      </div>
    `

    // Event listener para refrescar recomendaciones
    document.getElementById("refresh-recommendations")?.addEventListener("click", (e) => {
      this.showPersonalizedRecommendations(e)
    })
  }

  /**
   * Analiza preferencias del usuario
   */
  async analyzeUserPreferences() {
    const modal = document.createElement("div")
    modal.className = "fixed inset-0 bg-black bg-opacity-50 z-50"
    modal.innerHTML = `
      <div class="flex items-center justify-center min-h-screen p-4">
        <div class="bg-[var(--surface)] rounded-lg max-w-lg w-full p-6">
          <h3 class="font-display text-xl font-semibold mb-4">🧠 Análisis de Preferencias</h3>
          <div id="analysis-content" class="space-y-4">
            <div class="text-center py-8">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--primary)] mx-auto mb-4"></div>
              <p class="text-[var(--text-muted)]">Analizando tus gustos...</p>
            </div>
          </div>
          <div class="mt-6 text-center">
            <button onclick="this.closest('.fixed').remove()" class="bg-[var(--primary)] text-white px-6 py-2 rounded-lg hover:bg-[var(--secondary)] transition-colors duration-200">
              Cerrar
            </button>
          </div>
        </div>
      </div>
    `

    document.body.appendChild(modal)

    // Simular análisis
    setTimeout(() => {
      const analysisContent = document.getElementById("analysis-content")
      if (analysisContent) {
        analysisContent.innerHTML = this.generatePreferenceAnalysis()
      }
    }, 2000)
  }

  /**
   * Genera análisis de preferencias
   */
  generatePreferenceAnalysis() {
    const preferences = this.userProfile

    return `
      <div class="space-y-4">
        <div class="bg-[var(--background)] p-4 rounded-lg">
          <h4 class="font-semibold mb-2">Tu Perfil Gastronómico</h4>
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span class="font-medium">Aventurero:</span>
              <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div class="bg-[var(--primary)] h-2 rounded-full" style="width: ${(preferences.adventurous || 0.7) * 100}%"></div>
              </div>
            </div>
            <div>
              <span class="font-medium">Saludable:</span>
              <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div class="bg-[var(--primary)] h-2 rounded-full" style="width: ${(preferences.healthConscious || 0.6) * 100}%"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-[var(--background)] p-4 rounded-lg">
          <h4 class="font-semibold mb-2">Recomendaciones</h4>
          <ul class="text-sm space-y-1">
            <li>• Prueba nuestros platos de temporada</li>
            <li>• Los mariscos parecen ser tu fuerte</li>
            <li>• Considera nuestro menú degustación</li>
          </ul>
        </div>
      </div>
    `
  }

  /**
   * Envía mensaje al chat del asistente
   */
  async sendChatMessage() {
    const input = document.getElementById("chat-input")
    const messages = document.getElementById("chat-messages")

    if (!input || !messages || !input.value.trim()) return

    const userMessage = input.value.trim()
    input.value = ""

    // Añadir mensaje del usuario
    const userMessageEl = document.createElement("div")
    userMessageEl.className = "text-right"
    userMessageEl.innerHTML = `
      <div class="bg-[var(--primary)] text-white p-3 rounded-lg inline-block max-w-xs">
        <p class="text-sm">${userMessage}</p>
      </div>
    `
    messages.appendChild(userMessageEl)

    // Scroll al final
    messages.scrollTop = messages.scrollHeight

    // Simular respuesta del asistente
    setTimeout(() => {
      const response = this.generateAIResponse(userMessage)
      const aiMessageEl = document.createElement("div")
      aiMessageEl.innerHTML = `
        <div class="bg-[var(--background)] p-3 rounded-lg">
          <p class="text-sm">${response}</p>
        </div>
      `
      messages.appendChild(aiMessageEl)
      messages.scrollTop = messages.scrollHeight
    }, 1000)
  }

  /**
   * Genera respuesta del asistente IA
   */
  generateAIResponse(message) {
    const responses = {
      recomendacion: "Te recomiendo probar nuestro Carpaccio de Ternera, es muy popular entre nuestros clientes.",
      precio: "Nuestros precios van desde €12 para entrantes hasta €35 para platos principales.",
      vegetariano: "Tenemos excelentes opciones vegetarianas como el Risotto de Trufa y ensaladas frescas.",
      reserva: "Puedes hacer una reserva fácilmente desde nuestra página de reservas. ¿Te ayudo con eso?",
      horario: "Estamos abiertos de Lunes a Viernes de 12:00 a 23:00, y fines de semana de 11:00 a 24:00.",
    }

    const lowerMessage = message.toLowerCase()

    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        return response
      }
    }

    return "Gracias por tu pregunta. Nuestro equipo estará encantado de ayudarte con cualquier consulta específica sobre nuestro menú o servicios."
  }

  /**
   * Carga perfil de usuario desde localStorage
   */
  loadUserProfile() {
    try {
      const saved = localStorage.getItem("user_profile")
      return saved ? JSON.parse(saved) : this.getDefaultProfile()
    } catch (error) {
      console.warn("[v0] Error al cargar perfil de usuario:", error)
      return this.getDefaultProfile()
    }
  }

  /**
   * Obtiene perfil por defecto
   */
  getDefaultProfile() {
    return {
      age: 30,
      vegetarian: false,
      vegan: false,
      glutenFree: false,
      prefersSpicy: false,
      prefersSweet: true,
      budget: 50,
      isFirstVisit: true,
      adventurous: 0.7,
      healthConscious: 0.6,
      priceConscious: 0.5,
      prefersLocal: true,
      previousOrders: 0,
      avgRating: 0.5,
    }
  }

  /**
   * Actualiza perfil de usuario
   */
  updateUserProfile(dishId, action) {
    // Actualizar estadísticas basadas en la acción
    if (action === "liked") {
      this.userProfile.avgRating = Math.min(1.0, this.userProfile.avgRating + 0.1)
    } else if (action === "ordered") {
      this.userProfile.previousOrders += 1
      this.userProfile.isFirstVisit = false
    }

    // Guardar perfil actualizado
    try {
      localStorage.setItem("user_profile", JSON.stringify(this.userProfile))
    } catch (error) {
      console.warn("[v0] Error al guardar perfil de usuario:", error)
    }
  }

  /**
   * Muestra mensaje de error
   */
  showErrorMessage(message) {
    const errorEl = document.createElement("div")
    errorEl.className = "fixed top-4 right-4 bg-red-500 text-white p-4 rounded-lg shadow-lg z-50"
    errorEl.textContent = message

    document.body.appendChild(errorEl)

    setTimeout(() => {
      if (document.body.contains(errorEl)) {
        errorEl.remove()
      }
    }, 5000)
  }
}

// Inicializar integración de IA
const aiIntegration = new AIIntegration()

// Exportar para uso global
window.AIIntegration = AIIntegration
window.aiIntegration = aiIntegration

console.log("[v0] Integración de IA del restaurante inicializada")
