/**
 * Aplicación SPA para Restaurante Sabores y Estilo
 * Implementa navegación dinámica, búsqueda, filtros y funcionalidades de IA
 */

// Configuración global de la aplicación
const APP_CONFIG = {
  apiUrl: "https://api.spoonacular.com/recipes",
  apiKey: "demo-key", // En producción usar variable de entorno
  pages: ["home", "menu", "reservas", "contacto"],
  currentPage: "home",
}

// Estado global de la aplicación
const appState = {
  menuItems: [],
  filteredItems: [],
  reservations: [],
  searchQuery: "",
  currentFilters: {
    category: "all",
    priceRange: "all",
    dietary: "all",
  },
  aiModel: null,
  isLoading: false,
}

/**
 * Inicialización de la aplicación
 */
document.addEventListener("DOMContentLoaded", async () => {
  console.log("[v0] Inicializando aplicación Sabores y Estilo...")

  try {
    await initializeApp()
    setupEventListeners()
    await loadInitialData()
    await initializeAI()
    navigateToPage("home")

    console.log("[v0] Aplicación inicializada correctamente")
  } catch (error) {
    console.error("[v0] Error al inicializar la aplicación:", error)
    showErrorMessage("Error al cargar la aplicación. Por favor, recarga la página.")
  }
})

/**
 * Inicialización básica de la aplicación
 */
async function initializeApp() {
  // Configurar Tailwind CSS personalizado
  const tailwind = window.tailwind // Declare the variable before using it
  if (typeof tailwind !== "undefined") {
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: "#8B4513",
            secondary: "#D2691E",
            accent: "#F4A460",
            background: "#FFF8DC",
            surface: "#FFFFFF",
            text: "#2C1810",
            "text-muted": "#6B4423",
            border: "#E5D5C8",
          },
          fontFamily: {
            display: ["Playfair Display", "serif"],
            body: ["Inter", "sans-serif"],
          },
        },
      },
    }
  }
}

/**
 * Configuración de event listeners
 */
function setupEventListeners() {
  // Navegación SPA
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const page = e.target.getAttribute("data-page")
      if (page) {
        navigateToPage(page)
      }
    })
  })

  // Menú móvil
  const mobileMenuBtn = document.getElementById("mobile-menu-btn")
  const mobileMenu = document.getElementById("mobile-menu")

  mobileMenuBtn?.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden")
  })

  // Búsqueda global
  const searchBtn = document.getElementById("search-btn")
  const searchOverlay = document.getElementById("search-overlay")
  const closeSearch = document.getElementById("close-search")
  const searchInput = document.getElementById("search-input")

  searchBtn?.addEventListener("click", () => {
    searchOverlay.classList.remove("hidden")
    searchInput.focus()
  })

  closeSearch?.addEventListener("click", () => {
    searchOverlay.classList.add("hidden")
    searchInput.value = ""
    clearSearchResults()
  })

  // Búsqueda en tiempo real
  searchInput?.addEventListener("input", debounce(handleSearch, 300))

  // Cerrar overlay con Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      searchOverlay.classList.add("hidden")
    }
  })

  // Scroll navbar
  window.addEventListener("scroll", handleNavbarScroll)
}

/**
 * Navegación SPA - Carga dinámica de páginas
 */
async function navigateToPage(pageName) {
  if (!APP_CONFIG.pages.includes(pageName)) {
    console.warn(`[v0] Página no encontrada: ${pageName}`)
    return
  }

  console.log(`[v0] Navegando a página: ${pageName}`)

  // Actualizar estado
  APP_CONFIG.currentPage = pageName

  // Actualizar navegación activa
  updateActiveNavigation(pageName)

  // Cargar contenido de la página
  const mainContent = document.getElementById("main-content")
  mainContent.innerHTML =
    '<div class="flex items-center justify-center min-h-screen"><div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>'

  try {
    const pageContent = await loadPageContent(pageName)
    mainContent.innerHTML = pageContent

    // Inicializar funcionalidades específicas de la página
    await initializePageFeatures(pageName)

    // Scroll al top
    window.scrollTo({ top: 0, behavior: "smooth" })
  } catch (error) {
    console.error(`[v0] Error al cargar página ${pageName}:`, error)
    mainContent.innerHTML = `
            <div class="flex items-center justify-center min-h-screen">
                <div class="text-center">
                    <h2 class="text-2xl font-bold text-red-600 mb-4">Error al cargar la página</h2>
                    <p class="text-gray-600">Por favor, intenta de nuevo más tarde.</p>
                </div>
            </div>
        `
  }
}

/**
 * Actualizar navegación activa
 */
function updateActiveNavigation(activePage) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    const page = link.getAttribute("data-page")
    if (page === activePage) {
      link.classList.add("text-primary", "font-semibold")
      link.classList.remove("text-text")
    } else {
      link.classList.remove("text-primary", "font-semibold")
      link.classList.add("text-text")
    }
  })
}

/**
 * Carga el contenido de las páginas
 */
async function loadPageContent(pageName) {
  const pages = {
    home: () => generateHomePage(),
    menu: () => generateMenuPage(),
    reservas: () => generateReservasPage(),
    contacto: () => generateContactoPage(),
  }

  const pageGenerator = pages[pageName]
  if (!pageGenerator) {
    throw new Error(`Generador de página no encontrado: ${pageName}`)
  }

  return await pageGenerator()
}

/**
 * Genera la página de inicio
 */
function generateHomePage() {
  return `
        <!-- Hero Section -->
        <section class="relative h-screen flex items-center justify-center overflow-hidden">
            <div class="absolute inset-0 hero-gradient"></div>
            <div class="absolute inset-0 bg-black bg-opacity-30"></div>
            <img src="./public/elegant-restaurant.png" 
                 alt="Interior del restaurante" 
                 class="absolute inset-0 w-full h-full object-cover">
            
            <div class="relative z-10 text-center text-white px-4 max-w-4xl mx-auto fade-in">
                <h1 class="font-display text-5xl md:text-7xl font-bold mb-6 text-balance">
                    Sabores y Estilo
                </h1>
                <p class="text-xl md:text-2xl mb-8 text-pretty opacity-90">
                    Donde cada plato cuenta una historia y cada sabor despierta emociones
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <button class="bg-primary hover:bg-secondary text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover-lift" 
                            onclick="navigateToPage('menu')">
                        Explorar Menú
                    </button>
                    <button class="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300" 
                            onclick="navigateToPage('reservas')">
                        Reservar Mesa
                    </button>
                </div>
            </div>
            
            <!-- Scroll indicator -->
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
            </div>
        </section>

        <!-- Características principales -->
        <section class="py-20 bg-surface">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="font-display text-4xl font-bold text-text mb-4">Nuestra Propuesta</h2>
                    <p class="text-xl text-text-muted max-w-2xl mx-auto">
                        Combinamos tradición culinaria con innovación gastronómica para crear experiencias únicas
                    </p>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div class="text-center p-8 rounded-lg hover-lift bg-background">
                        <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13M0-13C4.168 5.477 5.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                            </svg>
                        </div>
                        <h3 class="font-display text-xl font-semibold mb-4">Menú Curado</h3>
                        <p class="text-text-muted">Selección cuidadosa de ingredientes premium y recetas tradicionales con toques modernos</p>
                    </div>
                    
                    <div class="text-center p-8 rounded-lg hover-lift bg-background">
                        <div class="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                            </svg>
                        </div>
                        <h3 class="font-display text-xl font-semibold mb-4">Experiencia IA</h3>
                        <p class="text-text-muted">Recomendaciones personalizadas basadas en tus preferencias y análisis de sabores</p>
                    </div>
                    
                    <div class="text-center p-8 rounded-lg hover-lift bg-background">
                        <div class="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                        </div>
                        <h3 class="font-display text-xl font-semibold mb-4">Ambiente Único</h3>
                        <p class="text-text-muted">Diseño interior cuidadosamente pensado para crear la atmósfera perfecta</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Platos destacados -->
        <section class="py-20 bg-background">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="font-display text-4xl font-bold text-text mb-4">Platos Destacados</h2>
                    <p class="text-xl text-text-muted">Descubre nuestras creaciones más populares</p>
                </div>
                
                <div id="featured-dishes" class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <!-- Los platos se cargarán dinámicamente -->
                </div>
                
                <div class="text-center mt-12">
                    <button class="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300" 
                            onclick="navigateToPage('menu')">
                        Ver Menú Completo
                    </button>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-20 bg-primary text-white">
            <div class="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                <h2 class="font-display text-4xl font-bold mb-6">¿Listo para una experiencia única?</h2>
                <p class="text-xl mb-8 opacity-90">
                    Reserva tu mesa y déjanos sorprenderte con nuestros sabores excepcionales
                </p>
                <button class="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300" 
                        onclick="navigateToPage('reservas')">
                    Hacer Reserva
                </button>
            </div>
        </section>
    `
}

/**
 * Genera la página del menú
 */
function generateMenuPage() {
  return `
    <div class="min-h-screen bg-background">
      <!-- Header del menú -->
      <section class="bg-primary text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="font-display text-4xl md:text-5xl font-bold mb-4">Nuestro Menú</h1>
          <p class="text-xl opacity-90">Descubre nuestras creaciones culinarias</p>
        </div>
      </section>

      <!-- Filtros del menú -->
      <section class="py-8 bg-surface border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-wrap gap-4 justify-center">
            <button class="filter-btn active" data-filter="all">Todos</button>
            <button class="filter-btn" data-filter="entrantes">Entrantes</button>
            <button class="filter-btn" data-filter="principales">Principales</button>
            <button class="filter-btn" data-filter="postres">Postres</button>
          </div>
        </div>
      </section>

      <!-- Lista del menú -->
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div id="menu-items-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <!-- Los elementos del menú se cargarán aquí -->
          </div>
        </div>
      </section>
    </div>
  `
}

/**
 * Genera la página de reservas
 */
function generateReservasPage() {
  return `
    <div class="min-h-screen bg-background">
      <!-- Header de reservas -->
      <section class="bg-secondary text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="font-display text-4xl md:text-5xl font-bold mb-4">Reservar Mesa</h1>
          <p class="text-xl opacity-90">Asegura tu lugar en nuestra experiencia gastronómica</p>
        </div>
      </section>

      <!-- Formulario de reservas -->
      <section class="py-16">
        <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="bg-surface rounded-lg shadow-lg p-8">
            <form id="reservation-form" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-text mb-2">Nombre</label>
                  <input type="text" required class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                </div>
                <div>
                  <label class="block text-sm font-medium text-text mb-2">Teléfono</label>
                  <input type="tel" required class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-text mb-2">Email</label>
                <input type="email" required class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label class="block text-sm font-medium text-text mb-2">Fecha</label>
                  <input type="date" required class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                </div>
                <div>
                  <label class="block text-sm font-medium text-text mb-2">Hora</label>
                  <select required class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option value="">Seleccionar hora</option>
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
                  <label class="block text-sm font-medium text-text mb-2">Personas</label>
                  <select required class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option value="">Número de personas</option>
                    <option value="1">1 persona</option>
                    <option value="2">2 personas</option>
                    <option value="3">3 personas</option>
                    <option value="4">4 personas</option>
                    <option value="5">5 personas</option>
                    <option value="6">6 personas</option>
                    <option value="7">7 personas</option>
                    <option value="8">8 personas</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-text mb-2">Comentarios especiales</label>
                <textarea rows="4" class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Alergias, celebraciones especiales, etc."></textarea>
              </div>

              <button type="submit" class="w-full bg-primary hover:bg-secondary text-white py-4 rounded-lg font-semibold text-lg transition-colors duration-300">
                Confirmar Reserva
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  `
}

/**
 * Genera la página de contacto
 */
function generateContactoPage() {
  return `
    <div class="min-h-screen bg-background">
      <!-- Header de contacto -->
      <section class="bg-accent text-white py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="font-display text-4xl md:text-5xl font-bold mb-4">Contacto</h1>
          <p class="text-xl opacity-90">Estamos aquí para atenderte</p>
        </div>
      </section>

      <!-- Información de contacto -->
      <section class="py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <!-- Información -->
            <div>
              <h2 class="font-display text-3xl font-bold text-text mb-8">Información</h2>
              
              <div class="space-y-6">
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-semibold text-text mb-1">Dirección</h3>
                    <p class="text-text-muted">Calle Gourmet 123<br>28001 Madrid, España</p>
                  </div>
                </div>

                <div class="flex items-start">
                  <div class="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-semibold text-text mb-1">Teléfono</h3>
                    <p class="text-text-muted">+34 91 123 45 67</p>
                  </div>
                </div>

                <div class="flex items-start">
                  <div class="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-semibold text-text mb-1">Email</h3>
                    <p class="text-text-muted">info@saboresyestilo.com</p>
                  </div>
                </div>

                <div class="flex items-start">
                  <div class="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-semibold text-text mb-1">Horarios</h3>
                    <p class="text-text-muted">
                      Lunes - Jueves: 19:00 - 23:00<br>
                      Viernes - Sábado: 19:00 - 24:00<br>
                      Domingo: 19:00 - 22:30
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Formulario de contacto -->
            <div>
              <h2 class="font-display text-3xl font-bold text-text mb-8">Envíanos un mensaje</h2>
              
              <form id="contact-form" class="space-y-6">
                <div>
                  <label class="block text-sm font-medium text-text mb-2">Nombre</label>
                  <input type="text" required class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                </div>

                <div>
                  <label class="block text-sm font-medium text-text mb-2">Email</label>
                  <input type="email" required class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                </div>

                <div>
                  <label class="block text-sm font-medium text-text mb-2">Asunto</label>
                  <select required class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option value="">Seleccionar asunto</option>
                    <option value="reserva">Consulta sobre reservas</option>
                    <option value="evento">Eventos privados</option>
                    <option value="menu">Información del menú</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-text mb-2">Mensaje</label>
                  <textarea rows="6" required class="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Escribe tu mensaje aquí..."></textarea>
                </div>

                <button type="submit" class="w-full bg-primary hover:bg-secondary text-white py-4 rounded-lg font-semibold text-lg transition-colors duration-300">
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  `
}

/**
 * Carga datos iniciales de la aplicación
 */
async function loadInitialData() {
  console.log("[v0] Cargando datos iniciales...")

  try {
    // Simular carga de menú desde API externa
    appState.menuItems = await fetchMenuItems()
    appState.filteredItems = [...appState.menuItems]

    console.log(`[v0] Cargados ${appState.menuItems.length} elementos del menú`)
  } catch (error) {
    console.error("[v0] Error al cargar datos iniciales:", error)
    // Usar datos de fallback
    appState.menuItems = getFallbackMenuItems()
    appState.filteredItems = [...appState.menuItems]
  }
}

/**
 * Simula la carga de elementos del menú desde una API externa
 */
async function fetchMenuItems() {
  // Simulación de llamada a API externa (Spoonacular o similar)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          name: "Salmón a la Parrilla",
          description: "Salmón fresco con salsa de limón y hierbas mediterráneas",
          price: 28.5,
          category: "principales",
          image: "./public/grilled-salmon-with-herbs.jpg",
          dietary: ["pescado", "sin-gluten"],
          ingredients: ["salmón", "limón", "romero", "aceite de oliva"],
          calories: 420,
          rating: 4.8,
        },
        {
          id: 2,
          name: "Risotto de Trufa",
          description: "Cremoso risotto con trufa negra y parmesano envejecido",
          price: 32.0,
          category: "principales",
          image: "./public/truffle-risotto-with-parmesan.jpg",
          dietary: ["vegetariano"],
          ingredients: ["arroz arborio", "trufa negra", "parmesano", "vino blanco"],
          calories: 580,
          rating: 4.9,
        },
        {
          id: 3,
          name: "Tarta de Chocolate",
          description: "Decadente tarta de chocolate belga con frambuesas frescas",
          price: 12.5,
          category: "postres",
          image: "./public/chocolate-tart-with-raspberries.jpg",
          dietary: ["vegetariano"],
          ingredients: ["chocolate belga", "frambuesas", "crema", "masa quebrada"],
          calories: 380,
          rating: 4.7,
        },
        {
          id: 4,
          name: "Ensalada César Gourmet",
          description: "Lechuga romana, pollo a la parrilla, crutones artesanales y aderezo césar casero",
          price: 18.0,
          category: "entrantes",
          image: "./public/gourmet-caesar-salad.png",
          dietary: ["sin-gluten-opcional"],
          ingredients: ["lechuga romana", "pollo", "parmesano", "crutones"],
          calories: 320,
          rating: 4.6,
        },
        {
          id: 5,
          name: "Paella Valenciana",
          description: "Auténtica paella con pollo, conejo, judías verdes y azafrán",
          price: 35.0,
          category: "principales",
          image: "./public/traditional-valencian-paella.jpg",
          dietary: ["sin-gluten"],
          ingredients: ["arroz bomba", "pollo", "conejo", "judías verdes", "azafrán"],
          calories: 650,
          rating: 4.8,
        },
        {
          id: 6,
          name: "Crema de Calabaza",
          description: "Suave crema de calabaza asada con semillas tostadas y aceite de trufa",
          price: 14.0,
          category: "entrantes",
          image: "./public/roasted-pumpkin-cream-soup.jpg",
          dietary: ["vegano", "sin-gluten"],
          ingredients: ["calabaza", "cebolla", "aceite de trufa", "semillas de calabaza"],
          calories: 180,
          rating: 4.5,
        },
      ])
    }, 1000)
  })
}

/**
 * Datos de fallback para el menú
 */
function getFallbackMenuItems() {
  return [
    {
      id: 1,
      name: "Plato del Chef",
      description: "Especialidad de la casa con ingredientes de temporada",
      price: 25.0,
      category: "principales",
      image: "./public/chef-special.png",
      dietary: [],
      ingredients: ["ingredientes frescos", "de temporada"],
      calories: 450,
      rating: 4.5,
    },
  ]
}

/**
 * Inicialización de funcionalidades específicas por página
 */
async function initializePageFeatures(pageName) {
  switch (pageName) {
    case "home":
      await loadFeaturedDishes()
      break
    case "menu":
      await initializeMenuFilters()
      await loadMenuItems()
      break
    case "reservas":
      await initializeReservationSystem()
      break
    case "contacto":
      await initializeContactForm()
      break
  }
}

/**
 * Cargar platos destacados en la página de inicio
 */
async function loadFeaturedDishes() {
  const container = document.getElementById("featured-dishes")
  if (!container) return

  const featuredItems = appState.menuItems.slice(0, 3)

  container.innerHTML = featuredItems
    .map(
      (item) => `
        <div class="bg-surface rounded-lg shadow-lg overflow-hidden hover-lift">
            <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover">
            <div class="p-6">
                <h3 class="font-display text-xl font-semibold mb-2">${item.name}</h3>
                <p class="text-text-muted mb-4">${item.description}</p>
                <div class="flex justify-between items-center">
                    <span class="text-2xl font-bold text-primary">€${item.price.toFixed(2)}</span>
                    <div class="flex items-center">
                        <span class="text-yellow-500">★</span>
                        <span class="ml-1 text-sm text-text-muted">${item.rating}</span>
                    </div>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

/**
 * Inicializar filtros del menú
 */
async function initializeMenuFilters() {
  console.log("[v0] Inicializando filtros del menú...")

  const filterButtons = document.querySelectorAll(".filter-btn")
  filterButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      // Remover clase activa de todos los botones
      filterButtons.forEach((btn) => btn.classList.remove("active"))
      // Agregar clase activa al botón clickeado
      e.target.classList.add("active")

      const filter = e.target.getAttribute("data-filter")
      filterMenuItems(filter)
    })
  })
}

/**
 * Cargar elementos del menú en la página
 */
async function loadMenuItems() {
  const container = document.getElementById("menu-items-container")
  if (!container) return

  container.innerHTML = appState.filteredItems
    .map(
      (item) => `
    <div id="menu-item-${item.id}" class="bg-surface rounded-lg shadow-lg overflow-hidden hover-lift">
      <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover" onerror="this.src='./public/placeholder.svg?height=200&width=300&text=Imagen+no+disponible'">
      <div class="p-6">
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-display text-xl font-semibold">${item.name}</h3>
          <span class="text-2xl font-bold text-primary">€${item.price.toFixed(2)}</span>
        </div>
        <p class="text-text-muted mb-4">${item.description}</p>
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <span class="text-yellow-500">★</span>
            <span class="ml-1 text-sm text-text-muted">${item.rating}</span>
            <span class="ml-2 text-sm text-text-muted">${item.calories} cal</span>
          </div>
          <div class="flex flex-wrap gap-1">
            ${item.dietary.map((diet) => `<span class="px-2 py-1 bg-accent text-white text-xs rounded">${diet}</span>`).join("")}
          </div>
        </div>
      </div>
    </div>
  `,
    )
    .join("")
}

/**
 * Filtrar elementos del menú
 */
function filterMenuItems(category) {
  if (category === "all") {
    appState.filteredItems = [...appState.menuItems]
  } else {
    appState.filteredItems = appState.menuItems.filter((item) => item.category === category)
  }
  loadMenuItems()
}

/**
 * Inicializar sistema de reservas
 */
async function initializeReservationSystem() {
  console.log("[v0] Inicializando sistema de reservas...")

  const form = document.getElementById("reservation-form")
  if (form) {
    form.addEventListener("submit", handleReservationSubmit)
  }
}

/**
 * Manejar envío de reserva
 */
function handleReservationSubmit(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const reservation = Object.fromEntries(formData.entries())

  console.log("[v0] Procesando reserva:", reservation)

  // Simular envío de reserva
  alert("¡Reserva confirmada! Te contactaremos pronto para confirmar los detalles.")
  e.target.reset()
}

/**
 * Inicializar formulario de contacto
 */
async function initializeContactForm() {
  console.log("[v0] Inicializando formulario de contacto...")

  const form = document.getElementById("contact-form")
  if (form) {
    form.addEventListener("submit", handleContactSubmit)
  }
}

/**
 * Manejar envío de contacto
 */
function handleContactSubmit(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const contact = Object.fromEntries(formData.entries())

  console.log("[v0] Procesando mensaje de contacto:", contact)

  // Simular envío de mensaje
  alert("¡Mensaje enviado! Te responderemos lo antes posible.")
  e.target.reset()
}

/**
 * Funciones de utilidad
 */

// Debounce para optimizar búsquedas
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Manejo del scroll del navbar
function handleNavbarScroll() {
  const navbar = document.getElementById("navbar")
  if (window.scrollY > 100) {
    navbar.classList.add("bg-opacity-95", "backdrop-blur-sm")
  } else {
    navbar.classList.remove("bg-opacity-95", "backdrop-blur-sm")
  }
}

// Búsqueda global
async function handleSearch(event) {
  const query = event.target.value.toLowerCase().trim()
  appState.searchQuery = query

  if (query.length < 2) {
    clearSearchResults()
    return
  }

  const results = appState.menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.ingredients.some((ingredient) => ingredient.toLowerCase().includes(query)),
  )

  displaySearchResults(results)
}

// Mostrar resultados de búsqueda
function displaySearchResults(results) {
  const container = document.getElementById("search-results")
  if (!container) return

  if (results.length === 0) {
    container.innerHTML = '<p class="text-text-muted text-center py-4">No se encontraron resultados</p>'
    return
  }

  container.innerHTML = results
    .map(
      (item) => `
        <div class="flex items-center p-3 hover:bg-background rounded-lg cursor-pointer" onclick="selectSearchResult(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-cover rounded-lg mr-3">
            <div class="flex-1">
                <h4 class="font-semibold text-sm">${item.name}</h4>
                <p class="text-xs text-text-muted">${item.category} • €${item.price.toFixed(2)}</p>
            </div>
        </div>
    `,
    )
    .join("")
}

// Limpiar resultados de búsqueda
function clearSearchResults() {
  const container = document.getElementById("search-results")
  if (container) {
    container.innerHTML = ""
  }
}

// Seleccionar resultado de búsqueda
function selectSearchResult(itemId) {
  document.getElementById("search-overlay").classList.add("hidden")
  navigateToPage("menu")
  // Aquí se podría hacer scroll al elemento específico
  setTimeout(() => {
    const element = document.getElementById(`menu-item-${itemId}`)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" })
      element.classList.add("ring-2", "ring-primary", "ring-opacity-50")
      setTimeout(() => {
        element.classList.remove("ring-2", "ring-primary", "ring-opacity-50")
      }, 2000)
    }
  }, 500)
}

// Mostrar mensaje de error
function showErrorMessage(message) {
  // Implementar sistema de notificaciones
  console.error("[v0] Error:", message)
}

// Inicialización de IA (placeholder para TensorFlow.js)
async function initializeAI() {
  console.log("[v0] Inicializando funcionalidades de IA...")

  try {
    // Aquí se cargaría el modelo de TensorFlow.js
    // appState.aiModel = await tf.loadLayersModel('/models/recommendation-model.json');
    console.log("[v0] IA inicializada correctamente")
  } catch (error) {
    console.warn("[v0] No se pudo cargar el modelo de IA:", error)
  }
}

// Exportar funciones globales para uso en HTML
window.navigateToPage = navigateToPage
window.selectSearchResult = selectSearchResult
