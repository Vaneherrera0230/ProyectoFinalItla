/**
 * Utilidades para manejo de APIs externas
 * Implementa Fetch API Client-Side con manejo de errores y cache
 */

// Configuración de APIs
const API_CONFIG = {
  spoonacular: {
    baseUrl: "https://api.spoonacular.com",
    key: "demo-key", // En producción usar variable de entorno
    endpoints: {
      recipes: "/recipes/complexSearch",
      recipeInfo: "/recipes/{id}/information",
      ingredients: "/recipes/{id}/ingredientWidget.json",
      nutrition: "/recipes/{id}/nutritionWidget.json",
    },
  },
  openWeather: {
    baseUrl: "https://api.openweathermap.org/data/2.5",
    key: "demo-key",
    endpoints: {
      current: "/weather",
      forecast: "/forecast",
    },
  },
}

// Cache simple para optimizar llamadas
const apiCache = new Map()
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutos

/**
 * Cliente HTTP genérico con manejo de errores
 */
class APIClient {
  constructor(baseUrl, apiKey) {
    this.baseUrl = baseUrl
    this.apiKey = apiKey
    this.defaultHeaders = {
      "Content-Type": "application/json",
      Accept: "application/json",
    }
  }

  /**
   * Realiza una petición HTTP
   */
  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`
    const cacheKey = `${url}_${JSON.stringify(options)}`

    // Verificar cache
    if (this.shouldUseCache(cacheKey)) {
      console.log(`[v0] Usando cache para: ${endpoint}`)
      return apiCache.get(cacheKey).data
    }

    const config = {
      method: options.method || "GET",
      headers: {
        ...this.defaultHeaders,
        ...options.headers,
      },
      ...options,
    }

    // Añadir API key según el método preferido
    if (this.apiKey) {
      if (config.method === "GET") {
        const separator = url.includes("?") ? "&" : "?"
        const finalUrl = `${url}${separator}apiKey=${this.apiKey}`
        return this.fetchWithRetry(finalUrl, config, cacheKey)
      } else {
        config.headers["X-API-Key"] = this.apiKey
        return this.fetchWithRetry(url, config, cacheKey)
      }
    }

    return this.fetchWithRetry(url, config, cacheKey)
  }

  /**
   * Fetch con reintentos automáticos
   */
  async fetchWithRetry(url, config, cacheKey, retries = 3) {
    for (let i = 0; i < retries; i++) {
      try {
        console.log(`[v0] Realizando petición a: ${url}`)

        const response = await fetch(url, config)

        if (!response.ok) {
          throw new APIError(`HTTP ${response.status}: ${response.statusText}`, response.status, url)
        }

        const data = await response.json()

        // Guardar en cache
        apiCache.set(cacheKey, {
          data,
          timestamp: Date.now(),
        })

        return data
      } catch (error) {
        console.warn(`[v0] Intento ${i + 1} fallido para ${url}:`, error.message)

        if (i === retries - 1) {
          throw error
        }

        // Esperar antes del siguiente intento
        await this.delay(1000 * (i + 1))
      }
    }
  }

  /**
   * Verifica si debe usar cache
   */
  shouldUseCache(cacheKey) {
    const cached = apiCache.get(cacheKey)
    if (!cached) return false

    const isExpired = Date.now() - cached.timestamp > CACHE_DURATION
    if (isExpired) {
      apiCache.delete(cacheKey)
      return false
    }

    return true
  }

  /**
   * Delay helper
   */
  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  // Métodos de conveniencia
  async get(endpoint, params = {}) {
    const queryString = new URLSearchParams(params).toString()
    const url = queryString ? `${endpoint}?${queryString}` : endpoint
    return this.request(url)
  }

  async post(endpoint, data) {
    return this.request(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async put(endpoint, data) {
    return this.request(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async delete(endpoint) {
    return this.request(endpoint, {
      method: "DELETE",
    })
  }
}

/**
 * Error personalizado para APIs
 */
class APIError extends Error {
  constructor(message, status, url) {
    super(message)
    this.name = "APIError"
    this.status = status
    this.url = url
  }
}

/**
 * Cliente para Spoonacular API
 */
class SpoonacularAPI extends APIClient {
  constructor() {
    super(API_CONFIG.spoonacular.baseUrl, API_CONFIG.spoonacular.key)
  }

  /**
   * Busca recetas por criterios
   */
  async searchRecipes(query, options = {}) {
    const params = {
      query,
      number: options.limit || 12,
      offset: options.offset || 0,
      diet: options.diet,
      cuisine: options.cuisine,
      type: options.type,
      maxReadyTime: options.maxTime,
      minCalories: options.minCalories,
      maxCalories: options.maxCalories,
      addRecipeInformation: true,
      fillIngredients: true,
    }

    // Filtrar parámetros undefined
    Object.keys(params).forEach((key) => {
      if (params[key] === undefined) {
        delete params[key]
      }
    })

    return this.get(API_CONFIG.spoonacular.endpoints.recipes, params)
  }

  /**
   * Obtiene información detallada de una receta
   */
  async getRecipeInfo(recipeId) {
    const endpoint = API_CONFIG.spoonacular.endpoints.recipeInfo.replace("{id}", recipeId)
    return this.get(endpoint, {
      includeNutrition: true,
    })
  }

  /**
   * Obtiene recetas similares
   */
  async getSimilarRecipes(recipeId, limit = 3) {
    return this.get(`/recipes/${recipeId}/similar`, {
      number: limit,
    })
  }

  /**
   * Obtiene recetas aleatorias
   */
  async getRandomRecipes(options = {}) {
    return this.get("/recipes/random", {
      number: options.limit || 6,
      tags: options.tags,
    })
  }
}

/**
 * Cliente para OpenWeather API
 */
class WeatherAPI extends APIClient {
  constructor() {
    super(API_CONFIG.openWeather.baseUrl, API_CONFIG.openWeather.key)
  }

  /**
   * Obtiene el clima actual
   */
  async getCurrentWeather(city) {
    return this.get(API_CONFIG.openWeather.endpoints.current, {
      q: city,
      units: "metric",
      lang: "es",
    })
  }

  /**
   * Obtiene pronóstico del tiempo
   */
  async getForecast(city, days = 5) {
    return this.get(API_CONFIG.openWeather.endpoints.forecast, {
      q: city,
      units: "metric",
      lang: "es",
      cnt: days * 8, // 8 mediciones por día (cada 3 horas)
    })
  }
}

/**
 * Simulador de API para desarrollo
 */
class MockAPI {
  /**
   * Simula respuesta de API con delay
   */
  static async mockResponse(data, delay = 1000) {
    await new Promise((resolve) => setTimeout(resolve, delay))

    // Simular 5% de errores
    if (Math.random() < 0.05) {
      throw new APIError("Simulated API Error", 500, "mock://api")
    }

    return data
  }

  /**
   * Genera datos de menú simulados
   */
  static async getMenuItems() {
    const mockItems = [
      {
        id: 101,
        name: "Carpaccio de Ternera",
        description: "Finas láminas de ternera con rúcula, parmesano y aceite de trufa",
        price: 22.5,
        category: "entrantes",
        image: "./public/placeholder.svg?height=300&width=400&text=Carpaccio",
        dietary: ["sin-gluten"],
        ingredients: ["ternera", "rúcula", "parmesano", "aceite de trufa"],
        calories: 280,
        rating: 4.6,
      },
      {
        id: 102,
        name: "Lubina a la Sal",
        description: "Lubina fresca cocinada en costra de sal con hierbas aromáticas",
        price: 34.0,
        category: "principales",
        image: "./public/placeholder.svg?height=300&width=400&text=Lubina",
        dietary: ["pescado", "sin-gluten"],
        ingredients: ["lubina", "sal marina", "romero", "tomillo"],
        calories: 380,
        rating: 4.9,
      },
    ]

    return this.mockResponse(mockItems)
  }

  /**
   * Simula reserva de mesa
   */
  static async createReservation(reservationData) {
    const mockReservation = {
      id: `RES-${Date.now()}`,
      ...reservationData,
      status: "confirmed",
      confirmationCode: Math.random().toString(36).substr(2, 8).toUpperCase(),
    }

    return this.mockResponse(mockReservation, 2000)
  }

  /**
   * Simula envío de mensaje de contacto
   */
  static async sendContactMessage(messageData) {
    const mockResponse = {
      id: `MSG-${Date.now()}`,
      ...messageData,
      status: "sent",
      timestamp: new Date().toISOString(),
    }

    return this.mockResponse(mockResponse, 1500)
  }
}

/**
 * Manager principal de APIs
 */
class APIManager {
  constructor() {
    this.spoonacular = new SpoonacularAPI()
    this.weather = new WeatherAPI()
    this.mock = MockAPI

    // Configurar modo de desarrollo
    this.isDevelopment = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
  }

  /**
   * Obtiene elementos del menú (con fallback a mock)
   */
  async getMenuItems(useRealAPI = false) {
    try {
      if (useRealAPI && !this.isDevelopment) {
        // Usar API real de Spoonacular
        const response = await this.spoonacular.searchRecipes("restaurant", {
          limit: 20,
          cuisine: "mediterranean,spanish",
        })

        return this.transformSpoonacularData(response.results)
      } else {
        // Usar datos mock para desarrollo
        return await this.mock.getMenuItems()
      }
    } catch (error) {
      console.warn("[v0] Error al obtener menú de API, usando datos de fallback:", error)
      return this.getFallbackMenuData()
    }
  }

  /**
   * Transforma datos de Spoonacular al formato interno
   */
  transformSpoonacularData(recipes) {
    return recipes.map((recipe) => ({
      id: recipe.id,
      name: recipe.title,
      description:
        recipe.summary?.replace(/<[^>]*>/g, "").substring(0, 150) + "..." || "Deliciosa receta de nuestro chef",
      price: this.generateRandomPrice(recipe.pricePerServing),
      category: this.mapRecipeType(recipe.dishTypes),
      image: recipe.image || "./public/placeholder.svg?height=300&width=400&text=Plato",
      dietary: this.mapDietaryInfo(recipe),
      ingredients: recipe.extendedIngredients?.slice(0, 5).map((ing) => ing.name) || [],
      calories: recipe.nutrition?.nutrients?.find((n) => n.name === "Calories")?.amount || 400,
      rating: recipe.spoonacularScore / 20 || 4.0,
    }))
  }

  /**
   * Mapea tipos de receta a categorías
   */
  mapRecipeType(dishTypes) {
    if (!dishTypes || dishTypes.length === 0) return "principales"

    const type = dishTypes[0].toLowerCase()
    if (type.includes("appetizer") || type.includes("starter")) return "entrantes"
    if (type.includes("dessert")) return "postres"
    if (type.includes("beverage") || type.includes("drink")) return "bebidas"
    return "principales"
  }

  /**
   * Mapea información dietética
   */
  mapDietaryInfo(recipe) {
    const dietary = []
    if (recipe.vegetarian) dietary.push("vegetariano")
    if (recipe.vegan) dietary.push("vegano")
    if (recipe.glutenFree) dietary.push("sin-gluten")
    if (recipe.dairyFree) dietary.push("sin-lactosa")
    return dietary
  }

  /**
   * Genera precio aleatorio basado en el costo por porción
   */
  generateRandomPrice(pricePerServing) {
    const base = pricePerServing ? pricePerServing / 100 : 15
    return Math.round(base * (2 + Math.random() * 2) * 100) / 100
  }

  /**
   * Datos de fallback
   */
  getFallbackMenuData() {
    return [
      {
        id: 1,
        name: "Especialidad del Chef",
        description: "Plato único preparado con ingredientes de temporada",
        price: 28.0,
        category: "principales",
        image: "./public/placeholder.svg?height=300&width=400&text=Chef+Special",
        dietary: [],
        ingredients: ["ingredientes frescos", "de temporada"],
        calories: 450,
        rating: 4.5,
      },
    ]
  }

  /**
   * Crea una reserva
   */
  async createReservation(reservationData) {
    try {
      return await this.mock.createReservation(reservationData)
    } catch (error) {
      console.error("[v0] Error al crear reserva:", error)
      throw new APIError("No se pudo procesar la reserva", 500, "reservation")
    }
  }

  /**
   * Envía mensaje de contacto
   */
  async sendContactMessage(messageData) {
    try {
      return await this.mock.sendContactMessage(messageData)
    } catch (error) {
      console.error("[v0] Error al enviar mensaje:", error)
      throw new APIError("No se pudo enviar el mensaje", 500, "contact")
    }
  }

  /**
   * Obtiene clima actual (para mostrar en la app)
   */
  async getCurrentWeather(city = "Madrid") {
    try {
      return await this.weather.getCurrentWeather(city)
    } catch (error) {
      console.warn("[v0] Error al obtener clima:", error)
      return null
    }
  }

  /**
   * Limpia cache de APIs
   */
  clearCache() {
    apiCache.clear()
    console.log("[v0] Cache de APIs limpiado")
  }

  /**
   * Obtiene estadísticas del cache
   */
  getCacheStats() {
    return {
      size: apiCache.size,
      keys: Array.from(apiCache.keys()),
    }
  }

  /**
   * Carga una imagen lazy
   */
  loadImage(img) {
    const src = img.dataset.src
    if (!src) return

    // Crear imagen temporal para precargar
    const tempImg = new Image()
    tempImg.onload = () => {
      img.src = src
      img.classList.add("loaded")
      img.removeAttribute("data-src")
    }
    tempImg.onerror = () => {
      img.src = "./public/placeholder.svg?height=300&width=400&text=Error+al+cargar"
      img.classList.add("error")
    }
    tempImg.src = src
  }

  /**
   * Precarga recursos críticos
   */
  preloadCriticalResources() {
    const criticalResources = [
      "./public/elegant-restaurant.png",
      "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap",
    ]

    criticalResources.forEach((resource) => {
      const link = document.createElement("link")
      link.rel = "preload"
      link.href = resource
      link.as = resource.includes(".css") ? "style" : "image"
      document.head.appendChild(link)
    })
  }
}

// Instancia global del manager de APIs
const apiManager = new APIManager()

// Exportar para uso global
window.APIManager = APIManager
window.APIError = APIError
window.apiManager = apiManager

// Exportar funciones específicas
window.getMenuItems = () => apiManager.getMenuItems()
window.createReservation = (data) => apiManager.createReservation(data)
window.sendContactMessage = (data) => apiManager.sendContactMessage(data)

console.log("[v0] API Manager inicializado correctamente")
