/**
 * Página del Menú - Funcionalidades avanzadas de filtrado y búsqueda
 */

/**
 * Genera la página del menú
 */
function generateMenuPage() {
  return `
        <section class="py-20 bg-background min-h-screen">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Header del menú -->
                <div class="text-center mb-12">
                    <h1 class="font-display text-4xl md:text-5xl font-bold text-text mb-4">Nuestro Menú</h1>
                    <p class="text-xl text-text-muted max-w-2xl mx-auto">
                        Descubre nuestra selección de platos cuidadosamente elaborados con ingredientes de primera calidad
                    </p>
                </div>

                <!-- Filtros y búsqueda -->
                <div class="bg-surface rounded-lg shadow-lg p-6 mb-8">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <!-- Filtro por categoría -->
                        <div>
                            <label class="block text-sm font-medium text-text mb-2">Categoría</label>
                            <select id="category-filter" class="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                <option value="all">Todas las categorías</option>
                                <option value="entrantes">Entrantes</option>
                                <option value="principales">Platos Principales</option>
                                <option value="postres">Postres</option>
                                <option value="bebidas">Bebidas</option>
                            </select>
                        </div>

                        <!-- Filtro por precio -->
                        <div>
                            <label class="block text-sm font-medium text-text mb-2">Rango de Precio</label>
                            <select id="price-filter" class="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                <option value="all">Todos los precios</option>
                                <option value="0-15">€0 - €15</option>
                                <option value="15-25">€15 - €25</option>
                                <option value="25-35">€25 - €35</option>
                                <option value="35+">€35+</option>
                            </select>
                        </div>

                        <!-- Filtro dietético -->
                        <div>
                            <label class="block text-sm font-medium text-text mb-2">Opciones Dietéticas</label>
                            <select id="dietary-filter" class="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                <option value="all">Todas las opciones</option>
                                <option value="vegetariano">Vegetariano</option>
                                <option value="vegano">Vegano</option>
                                <option value="sin-gluten">Sin Gluten</option>
                                <option value="pescado">Pescado</option>
                            </select>
                        </div>

                        <!-- Ordenar por -->
                        <div>
                            <label class="block text-sm font-medium text-text mb-2">Ordenar por</label>
                            <select id="sort-filter" class="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                <option value="name">Nombre</option>
                                <option value="price-low">Precio (menor a mayor)</option>
                                <option value="price-high">Precio (mayor a menor)</option>
                                <option value="rating">Valoración</option>
                                <option value="calories">Calorías</option>
                            </select>
                        </div>
                    </div>

                    <!-- Botones de acción -->
                    <div class="flex flex-wrap gap-4 mt-6">
                        <button id="clear-filters" class="px-4 py-2 border border-border rounded-lg hover:bg-background transition-colors duration-200">
                            Limpiar Filtros
                        </button>
                        <button id="ai-recommendations" class="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-primary transition-colors duration-200">
                            🤖 Recomendaciones IA
                        </button>
                        <div class="flex-1"></div>
                        <div class="text-sm text-text-muted flex items-center">
                            <span id="results-count">0 platos encontrados</span>
                        </div>
                    </div>
                </div>

                <!-- Grid de platos -->
                <div id="menu-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <!-- Los platos se cargarán dinámicamente -->
                </div>

                <!-- Loading state -->
                <div id="menu-loading" class="hidden text-center py-12">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p class="text-text-muted">Cargando platos...</p>
                </div>

                <!-- Empty state -->
                <div id="menu-empty" class="hidden text-center py-12">
                    <div class="text-6xl mb-4">🍽️</div>
                    <h3 class="text-xl font-semibold text-text mb-2">No se encontraron platos</h3>
                    <p class="text-text-muted mb-4">Intenta ajustar los filtros para ver más opciones</p>
                    <button onclick="clearAllFilters()" class="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition-colors duration-200">
                        Ver Todos los Platos
                    </button>
                </div>
            </div>
        </section>

        <!-- Modal de detalles del plato -->
        <div id="dish-modal" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden">
            <div class="flex items-center justify-center min-h-screen p-4">
                <div class="bg-surface rounded-lg max-w-2xl w-full max-h-screen overflow-y-auto">
                    <div id="dish-modal-content">
                        <!-- Contenido del modal se carga dinámicamente -->
                    </div>
                </div>
            </div>
        </div>
    `
}

/**
 * Inicializa los filtros del menú
 */
async function initializeMenuFilters() {
  console.log("[v0] Inicializando filtros del menú...")

  // Renderizar platos iniciales
  renderMenuItems(window.appState.filteredItems)

  // Configurar event listeners para filtros
  setupMenuFilters()

  // Actualizar contador de resultados
  updateResultsCount()
}

/**
 * Configura los event listeners para los filtros
 */
function setupMenuFilters() {
  const categoryFilter = document.getElementById("category-filter")
  const priceFilter = document.getElementById("price-filter")
  const dietaryFilter = document.getElementById("dietary-filter")
  const sortFilter = document.getElementById("sort-filter")
  const clearFiltersBtn = document.getElementById("clear-filters")
  const aiRecommendationsBtn = document.getElementById("ai-recommendations")

  // Event listeners para filtros
  categoryFilter?.addEventListener("change", applyFilters)
  priceFilter?.addEventListener("change", applyFilters)
  dietaryFilter?.addEventListener("change", applyFilters)
  sortFilter?.addEventListener("change", applyFilters)

  // Limpiar filtros
  clearFiltersBtn?.addEventListener("click", clearAllFilters)

  // Recomendaciones IA
  aiRecommendationsBtn?.addEventListener("click", showAIRecommendations)
}

/**
 * Aplica todos los filtros activos
 */
function applyFilters() {
  console.log("[v0] Aplicando filtros...")

  const categoryFilter = document.getElementById("category-filter")?.value || "all"
  const priceFilter = document.getElementById("price-filter")?.value || "all"
  const dietaryFilter = document.getElementById("dietary-filter")?.value || "all"
  const sortFilter = document.getElementById("sort-filter")?.value || "name"

  // Actualizar estado de filtros
  window.appState.currentFilters = {
    category: categoryFilter,
    priceRange: priceFilter,
    dietary: dietaryFilter,
  }

  // Filtrar elementos
  let filteredItems = [...window.appState.menuItems]

  // Filtro por categoría
  if (categoryFilter !== "all") {
    filteredItems = filteredItems.filter((item) => item.category === categoryFilter)
  }

  // Filtro por precio
  if (priceFilter !== "all") {
    const [min, max] = getPriceRange(priceFilter)
    filteredItems = filteredItems.filter((item) => {
      if (max === null) return item.price >= min
      return item.price >= min && item.price <= max
    })
  }

  // Filtro dietético
  if (dietaryFilter !== "all") {
    filteredItems = filteredItems.filter((item) => item.dietary.includes(dietaryFilter))
  }

  // Ordenar elementos
  filteredItems = sortMenuItems(filteredItems, sortFilter)

  // Actualizar estado y renderizar
  window.appState.filteredItems = filteredItems
  renderMenuItems(filteredItems)
  updateResultsCount()
}

/**
 * Convierte el filtro de precio en rango numérico
 */
function getPriceRange(priceFilter) {
  const ranges = {
    "0-15": [0, 15],
    "15-25": [15, 25],
    "25-35": [25, 35],
    "35+": [35, null],
  }
  return ranges[priceFilter] || [0, null]
}

/**
 * Ordena los elementos del menú
 */
function sortMenuItems(items, sortBy) {
  const sortFunctions = {
    name: (a, b) => a.name.localeCompare(b.name),
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    calories: (a, b) => a.calories - b.calories,
  }

  const sortFunction = sortFunctions[sortBy] || sortFunctions["name"]
  return [...items].sort(sortFunction)
}

/**
 * Renderiza los elementos del menú
 */
function renderMenuItems(items) {
  const container = document.getElementById("menu-grid")
  const loading = document.getElementById("menu-loading")
  const empty = document.getElementById("menu-empty")

  if (!container) return

  // Mostrar loading
  loading?.classList.remove("hidden")
  container.innerHTML = ""
  empty?.classList.add("hidden")

  // Simular delay de carga
  setTimeout(() => {
    loading?.classList.add("hidden")

    if (items.length === 0) {
      empty?.classList.remove("hidden")
      return
    }

    container.innerHTML = items.map((item) => createMenuItemCard(item)).join("")

    // Añadir animación de entrada
    const cards = container.querySelectorAll(".menu-item-card")
    cards.forEach((card, index) => {
      card.style.animationDelay = `${index * 0.1}s`
      card.classList.add("fade-in")
    })
  }, 300)
}

/**
 * Crea la tarjeta de un elemento del menú
 */
function createMenuItemCard(item) {
  const dietaryTags = item.dietary
    .map((diet) => `<span class="inline-block bg-accent text-white text-xs px-2 py-1 rounded-full">${diet}</span>`)
    .join(" ")

  return `
        <div id="menu-item-${item.id}" class="menu-item-card bg-surface rounded-lg shadow-lg overflow-hidden hover-lift cursor-pointer" onclick="showDishDetails(${item.id})">
            <div class="relative">
                <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover">
                <div class="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full px-2 py-1 flex items-center">
                    <span class="text-yellow-500 text-sm">★</span>
                    <span class="ml-1 text-sm font-medium">${item.rating}</span>
                </div>
            </div>
            
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-display text-xl font-semibold text-text">${item.name}</h3>
                    <span class="text-2xl font-bold text-primary">€${item.price.toFixed(2)}</span>
                </div>
                
                <p class="text-text-muted mb-4 text-sm line-clamp-2">${item.description}</p>
                
                <div class="flex flex-wrap gap-2 mb-4">
                    ${dietaryTags}
                </div>
                
                <div class="flex justify-between items-center text-sm text-text-muted">
                    <span>${item.calories} cal</span>
                    <span class="capitalize">${item.category}</span>
                </div>
                
                <button class="w-full mt-4 bg-primary text-white py-2 rounded-lg hover:bg-secondary transition-colors duration-200 font-medium" onclick="event.stopPropagation(); addToOrder(${item.id})">
                    Añadir al Pedido
                </button>
            </div>
        </div>
    `
}

/**
 * Muestra los detalles de un plato en modal
 */
function showDishDetails(itemId) {
  const item = window.appState.menuItems.find((i) => i.id === itemId)
  if (!item) return

  const modal = document.getElementById("dish-modal")
  const content = document.getElementById("dish-modal-content")

  if (!modal || !content) return

  const dietaryTags = item.dietary
    .map((diet) => `<span class="inline-block bg-accent text-white text-xs px-2 py-1 rounded-full">${diet}</span>`)
    .join(" ")

  const ingredientsList = item.ingredients
    .map((ingredient) => `<li class="text-text-muted">${ingredient}</li>`)
    .join("")

  content.innerHTML = `
        <div class="relative">
            <img src="${item.image}" alt="${item.name}" class="w-full h-64 object-cover">
            <button onclick="closeDishModal()" class="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full p-2 hover:bg-opacity-100 transition-all duration-200">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
        
        <div class="p-6">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <h2 class="font-display text-3xl font-bold text-text mb-2">${item.name}</h2>
                    <div class="flex items-center mb-2">
                        <span class="text-yellow-500 text-lg">★</span>
                        <span class="ml-1 font-medium">${item.rating}</span>
                        <span class="ml-2 text-text-muted">• ${item.calories} calorías</span>
                    </div>
                </div>
                <span class="text-3xl font-bold text-primary">€${item.price.toFixed(2)}</span>
            </div>
            
            <p class="text-text-muted mb-6 text-lg">${item.description}</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <h3 class="font-semibold text-text mb-3">Ingredientes</h3>
                    <ul class="space-y-1">
                        ${ingredientsList}
                    </ul>
                </div>
                
                <div>
                    <h3 class="font-semibold text-text mb-3">Información Dietética</h3>
                    <div class="flex flex-wrap gap-2">
                        ${dietaryTags}
                    </div>
                    
                    <div class="mt-4 space-y-2 text-sm">
                        <div class="flex justify-between">
                            <span>Calorías:</span>
                            <span class="font-medium">${item.calories}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Categoría:</span>
                            <span class="font-medium capitalize">${item.category}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="flex gap-4">
                <button onclick="addToOrder(${item.id}); closeDishModal();" class="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-secondary transition-colors duration-200 font-semibold">
                    Añadir al Pedido - €${item.price.toFixed(2)}
                </button>
                <button onclick="getAIRecommendation(${item.id})" class="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors duration-200 font-semibold">
                    🤖 Recomendar Similar
                </button>
            </div>
        </div>
    `

  modal.classList.remove("hidden")
  document.body.style.overflow = "hidden"
}

/**
 * Cierra el modal de detalles
 */
function closeDishModal() {
  const modal = document.getElementById("dish-modal")
  modal?.classList.add("hidden")
  document.body.style.overflow = "auto"
}

/**
 * Limpia todos los filtros
 */
function clearAllFilters() {
  console.log("[v0] Limpiando todos los filtros...")

  // Resetear selects
  document.getElementById("category-filter").value = "all"
  document.getElementById("price-filter").value = "all"
  document.getElementById("dietary-filter").value = "all"
  document.getElementById("sort-filter").value = "name"

  // Resetear estado
  window.appState.currentFilters = {
    category: "all",
    priceRange: "all",
    dietary: "all",
  }

  // Aplicar filtros (que ahora mostrarán todo)
  applyFilters()
}

/**
 * Actualiza el contador de resultados
 */
function updateResultsCount() {
  const counter = document.getElementById("results-count")
  if (counter) {
    const count = window.appState.filteredItems.length
    counter.textContent = `${count} plato${count !== 1 ? "s" : ""} encontrado${count !== 1 ? "s" : ""}`
  }
}

/**
 * Muestra recomendaciones de IA
 */
async function showAIRecommendations() {
  console.log("[v0] Generando recomendaciones de IA...")

  // Simular análisis de IA
  const loadingBtn = document.getElementById("ai-recommendations")
  const originalText = loadingBtn.textContent
  loadingBtn.textContent = "🤖 Analizando..."
  loadingBtn.disabled = true

  setTimeout(() => {
    // Simular recomendaciones basadas en popularidad y rating
    const recommendations = window.appState.menuItems
      .filter((item) => item.rating >= 4.5)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3)

    window.appState.filteredItems = recommendations
    renderMenuItems(recommendations)
    updateResultsCount()

    loadingBtn.textContent = originalText
    loadingBtn.disabled = false

    // Mostrar notificación
    showNotification("🤖 Recomendaciones de IA aplicadas basadas en popularidad y valoraciones")
  }, 2000)
}

/**
 * Obtiene recomendación de IA para un plato específico
 */
async function getAIRecommendation(itemId) {
  console.log(`[v0] Obteniendo recomendación de IA para item ${itemId}...`)

  const currentItem = window.appState.menuItems.find((item) => item.id === itemId)
  if (!currentItem) return

  // Simular análisis de IA para encontrar platos similares
  const similarItems = window.appState.menuItems
    .filter(
      (item) =>
        item.id !== itemId &&
        (item.category === currentItem.category || item.dietary.some((diet) => currentItem.dietary.includes(diet))),
    )
    .slice(0, 2)

  if (similarItems.length > 0) {
    const recommendations = similarItems.map((item) => item.name).join(", ")
    showNotification(`🤖 Basado en "${currentItem.name}", te recomendamos: ${recommendations}`)
  } else {
    showNotification("🤖 No se encontraron recomendaciones similares en este momento")
  }
}

/**
 * Añade un plato al pedido (funcionalidad futura)
 */
function addToOrder(itemId) {
  const item = window.appState.menuItems.find((i) => i.id === itemId)
  if (!item) return

  console.log(`[v0] Añadiendo al pedido: ${item.name}`)
  showNotification(`✅ "${item.name}" añadido al pedido`)

  // Aquí se implementaría la lógica del carrito de compras
}

/**
 * Muestra una notificación temporal
 */
function showNotification(message) {
  // Crear elemento de notificación
  const notification = document.createElement("div")
  notification.className =
    "fixed top-20 right-4 bg-primary text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300"
  notification.textContent = message

  document.body.appendChild(notification)

  // Mostrar notificación
  setTimeout(() => {
    notification.classList.remove("translate-x-full")
  }, 100)

  // Ocultar después de 3 segundos
  setTimeout(() => {
    notification.classList.add("translate-x-full")
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

// Exportar funciones globales
window.showDishDetails = showDishDetails
window.closeDishModal = closeDishModal
window.clearAllFilters = clearAllFilters
window.showAIRecommendations = showAIRecommendations
window.getAIRecommendation = getAIRecommendation
window.addToOrder = addToOrder
window.generateMenuPage = generateMenuPage
window.initializeMenuFilters = initializeMenuFilters

// Cerrar modal al hacer clic fuera
document.addEventListener("click", (e) => {
  const modal = document.getElementById("dish-modal")
  if (e.target === modal) {
    closeDishModal()
  }
})
