/**
 * Sistema de almacenamiento local y gestión de estado
 * Implementa localStorage, sessionStorage y cache en memoria
 */

/**
 * Clase para manejo de almacenamiento local
 */
class StorageManager {
  constructor() {
    this.prefix = "sabores_estilo_"
    this.memoryCache = new Map()
    this.listeners = new Map()

    // Verificar soporte de localStorage
    this.hasLocalStorage = this.checkLocalStorageSupport()
    this.hasSessionStorage = this.checkSessionStorageSupport()

    console.log("[v0] Storage Manager inicializado")
  }

  /**
   * Verifica soporte de localStorage
   */
  checkLocalStorageSupport() {
    try {
      const test = "__storage_test__"
      localStorage.setItem(test, test)
      localStorage.removeItem(test)
      return true
    } catch (e) {
      console.warn("[v0] localStorage no disponible")
      return false
    }
  }

  /**
   * Verifica soporte de sessionStorage
   */
  checkSessionStorageSupport() {
    try {
      const test = "__session_test__"
      sessionStorage.setItem(test, test)
      sessionStorage.removeItem(test)
      return true
    } catch (e) {
      console.warn("[v0] sessionStorage no disponible")
      return false
    }
  }

  /**
   * Guarda datos en localStorage
   */
  setLocal(key, value, expiration = null) {
    if (!this.hasLocalStorage) {
      console.warn("[v0] localStorage no disponible, usando memoria")
      return this.setMemory(key, value, expiration)
    }

    try {
      const data = {
        value,
        timestamp: Date.now(),
        expiration: expiration ? Date.now() + expiration : null,
      }

      localStorage.setItem(this.prefix + key, JSON.stringify(data))
      this.notifyListeners(key, value, "local")
      return true
    } catch (error) {
      console.error("[v0] Error al guardar en localStorage:", error)
      return false
    }
  }

  /**
   * Obtiene datos de localStorage
   */
  getLocal(key, defaultValue = null) {
    if (!this.hasLocalStorage) {
      return this.getMemory(key, defaultValue)
    }

    try {
      const stored = localStorage.getItem(this.prefix + key)
      if (!stored) return defaultValue

      const data = JSON.parse(stored)

      // Verificar expiración
      if (data.expiration && Date.now() > data.expiration) {
        this.removeLocal(key)
        return defaultValue
      }

      return data.value
    } catch (error) {
      console.error("[v0] Error al leer localStorage:", error)
      return defaultValue
    }
  }

  /**
   * Elimina datos de localStorage
   */
  removeLocal(key) {
    if (!this.hasLocalStorage) {
      return this.removeMemory(key)
    }

    try {
      localStorage.removeItem(this.prefix + key)
      this.notifyListeners(key, null, "local")
      return true
    } catch (error) {
      console.error("[v0] Error al eliminar de localStorage:", error)
      return false
    }
  }

  /**
   * Guarda datos en sessionStorage
   */
  setSession(key, value) {
    if (!this.hasSessionStorage) {
      console.warn("[v0] sessionStorage no disponible, usando memoria")
      return this.setMemory(key, value)
    }

    try {
      const data = {
        value,
        timestamp: Date.now(),
      }

      sessionStorage.setItem(this.prefix + key, JSON.stringify(data))
      this.notifyListeners(key, value, "session")
      return true
    } catch (error) {
      console.error("[v0] Error al guardar en sessionStorage:", error)
      return false
    }
  }

  /**
   * Obtiene datos de sessionStorage
   */
  getSession(key, defaultValue = null) {
    if (!this.hasSessionStorage) {
      return this.getMemory(key, defaultValue)
    }

    try {
      const stored = sessionStorage.getItem(this.prefix + key)
      if (!stored) return defaultValue

      const data = JSON.parse(stored)
      return data.value
    } catch (error) {
      console.error("[v0] Error al leer sessionStorage:", error)
      return defaultValue
    }
  }

  /**
   * Elimina datos de sessionStorage
   */
  removeSession(key) {
    if (!this.hasSessionStorage) {
      return this.removeMemory(key)
    }

    try {
      sessionStorage.removeItem(this.prefix + key)
      this.notifyListeners(key, null, "session")
      return true
    } catch (error) {
      console.error("[v0] Error al eliminar de sessionStorage:", error)
      return false
    }
  }

  /**
   * Guarda datos en memoria (fallback)
   */
  setMemory(key, value, expiration = null) {
    const data = {
      value,
      timestamp: Date.now(),
      expiration: expiration ? Date.now() + expiration : null,
    }

    this.memoryCache.set(key, data)
    this.notifyListeners(key, value, "memory")
    return true
  }

  /**
   * Obtiene datos de memoria
   */
  getMemory(key, defaultValue = null) {
    const data = this.memoryCache.get(key)
    if (!data) return defaultValue

    // Verificar expiración
    if (data.expiration && Date.now() > data.expiration) {
      this.removeMemory(key)
      return defaultValue
    }

    return data.value
  }

  /**
   * Elimina datos de memoria
   */
  removeMemory(key) {
    const removed = this.memoryCache.delete(key)
    if (removed) {
      this.notifyListeners(key, null, "memory")
    }
    return removed
  }

  /**
   * Limpia todos los datos
   */
  clear(type = "all") {
    switch (type) {
      case "local":
        if (this.hasLocalStorage) {
          Object.keys(localStorage).forEach((key) => {
            if (key.startsWith(this.prefix)) {
              localStorage.removeItem(key)
            }
          })
        }
        break
      case "session":
        if (this.hasSessionStorage) {
          Object.keys(sessionStorage).forEach((key) => {
            if (key.startsWith(this.prefix)) {
              sessionStorage.removeItem(key)
            }
          })
        }
        break
      case "memory":
        this.memoryCache.clear()
        break
      case "all":
        this.clear("local")
        this.clear("session")
        this.clear("memory")
        break
    }
  }

  /**
   * Obtiene estadísticas de uso
   */
  getStats() {
    const stats = {
      local: { count: 0, size: 0 },
      session: { count: 0, size: 0 },
      memory: { count: this.memoryCache.size, size: 0 },
    }

    // Estadísticas de localStorage
    if (this.hasLocalStorage) {
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith(this.prefix)) {
          stats.local.count++
          stats.local.size += localStorage.getItem(key).length
        }
      })
    }

    // Estadísticas de sessionStorage
    if (this.hasSessionStorage) {
      Object.keys(sessionStorage).forEach((key) => {
        if (key.startsWith(this.prefix)) {
          stats.session.count++
          stats.session.size += sessionStorage.getItem(key).length
        }
      })
    }

    // Estadísticas de memoria
    this.memoryCache.forEach((value) => {
      stats.memory.size += JSON.stringify(value).length
    })

    return stats
  }

  /**
   * Añade listener para cambios en storage
   */
  addListener(key, callback) {
    if (!this.listeners.has(key)) {
      this.listeners.set(key, [])
    }
    this.listeners.get(key).push(callback)
  }

  /**
   * Elimina listener
   */
  removeListener(key, callback) {
    const listeners = this.listeners.get(key)
    if (listeners) {
      const index = listeners.indexOf(callback)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }

  /**
   * Notifica a los listeners
   */
  notifyListeners(key, value, type) {
    const listeners = this.listeners.get(key)
    if (listeners) {
      listeners.forEach((callback) => {
        try {
          callback(value, key, type)
        } catch (error) {
          console.error("[v0] Error en listener de storage:", error)
        }
      })
    }
  }
}

/**
 * Clase para gestión de preferencias del usuario
 */
class UserPreferences {
  constructor(storageManager) {
    this.storage = storageManager
    this.defaults = {
      theme: "light",
      language: "es",
      notifications: true,
      autoSave: true,
      animationsEnabled: true,
      soundEnabled: true,
      fontSize: "medium",
      highContrast: false,
    }
  }

  /**
   * Obtiene una preferencia
   */
  get(key, defaultValue = null) {
    const value = this.storage.getLocal(`pref_${key}`, defaultValue)
    return value !== null ? value : this.defaults[key]
  }

  /**
   * Establece una preferencia
   */
  set(key, value) {
    this.storage.setLocal(`pref_${key}`, value)
    this.applyPreference(key, value)
  }

  /**
   * Obtiene todas las preferencias
   */
  getAll() {
    const prefs = {}
    Object.keys(this.defaults).forEach((key) => {
      prefs[key] = this.get(key)
    })
    return prefs
  }

  /**
   * Establece múltiples preferencias
   */
  setAll(preferences) {
    Object.entries(preferences).forEach(([key, value]) => {
      this.set(key, value)
    })
  }

  /**
   * Resetea a valores por defecto
   */
  reset() {
    Object.keys(this.defaults).forEach((key) => {
      this.storage.removeLocal(`pref_${key}`)
    })
    this.applyAllPreferences()
  }

  /**
   * Aplica una preferencia al DOM
   */
  applyPreference(key, value) {
    switch (key) {
      case "theme":
        document.documentElement.setAttribute("data-theme", value)
        break
      case "fontSize":
        document.documentElement.style.fontSize = this.getFontSizeValue(value)
        break
      case "highContrast":
        document.documentElement.classList.toggle("high-contrast", value)
        break
      case "animationsEnabled":
        document.documentElement.classList.toggle("no-animations", !value)
        break
    }
  }

  /**
   * Aplica todas las preferencias
   */
  applyAllPreferences() {
    const prefs = this.getAll()
    Object.entries(prefs).forEach(([key, value]) => {
      this.applyPreference(key, value)
    })
  }

  /**
   * Convierte tamaño de fuente a valor CSS
   */
  getFontSizeValue(size) {
    const sizes = {
      small: "14px",
      medium: "16px",
      large: "18px",
      xlarge: "20px",
    }
    return sizes[size] || sizes.medium
  }
}

/**
 * Clase para gestión de carrito de compras
 */
class ShoppingCart {
  constructor(storageManager) {
    this.storage = storageManager
    this.items = this.loadCart()
    this.listeners = []
  }

  /**
   * Carga el carrito desde storage
   */
  loadCart() {
    return this.storage.getLocal("cart", [])
  }

  /**
   * Guarda el carrito en storage
   */
  saveCart() {
    this.storage.setLocal("cart", this.items)
    this.notifyListeners()
  }

  /**
   * Añade un item al carrito
   */
  addItem(item, quantity = 1) {
    const existingIndex = this.items.findIndex((i) => i.id === item.id)

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity
    } else {
      this.items.push({
        ...item,
        quantity,
        addedAt: Date.now(),
      })
    }

    this.saveCart()
    return this.items
  }

  /**
   * Elimina un item del carrito
   */
  removeItem(itemId) {
    this.items = this.items.filter((item) => item.id !== itemId)
    this.saveCart()
    return this.items
  }

  /**
   * Actualiza la cantidad de un item
   */
  updateQuantity(itemId, quantity) {
    const item = this.items.find((i) => i.id === itemId)
    if (item) {
      if (quantity <= 0) {
        this.removeItem(itemId)
      } else {
        item.quantity = quantity
        this.saveCart()
      }
    }
    return this.items
  }

  /**
   * Limpia el carrito
   */
  clear() {
    this.items = []
    this.saveCart()
    return this.items
  }

  /**
   * Obtiene el total del carrito
   */
  getTotal() {
    return this.items.reduce((total, item) => {
      return total + item.price * item.quantity
    }, 0)
  }

  /**
   * Obtiene el número total de items
   */
  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0)
  }

  /**
   * Obtiene todos los items
   */
  getItems() {
    return [...this.items]
  }

  /**
   * Añade listener para cambios en el carrito
   */
  addListener(callback) {
    this.listeners.push(callback)
  }

  /**
   * Elimina listener
   */
  removeListener(callback) {
    const index = this.listeners.indexOf(callback)
    if (index > -1) {
      this.listeners.splice(index, 1)
    }
  }

  /**
   * Notifica a los listeners
   */
  notifyListeners() {
    this.listeners.forEach((callback) => {
      try {
        callback(this.items, this.getTotal(), this.getItemCount())
      } catch (error) {
        console.error("[v0] Error en listener del carrito:", error)
      }
    })
  }
}

/**
 * Clase para gestión de historial de navegación
 */
class NavigationHistory {
  constructor(storageManager) {
    this.storage = storageManager
    this.history = this.loadHistory()
    this.maxEntries = 50
  }

  /**
   * Carga el historial desde storage
   */
  loadHistory() {
    return this.storage.getSession("nav_history", [])
  }

  /**
   * Guarda el historial en storage
   */
  saveHistory() {
    this.storage.setSession("nav_history", this.history)
  }

  /**
   * Añade una entrada al historial
   */
  addEntry(page, data = {}) {
    const entry = {
      page,
      data,
      timestamp: Date.now(),
      url: window.location.href,
    }

    // Evitar duplicados consecutivos
    const lastEntry = this.history[this.history.length - 1]
    if (lastEntry && lastEntry.page === page) {
      return
    }

    this.history.push(entry)

    // Limitar el tamaño del historial
    if (this.history.length > this.maxEntries) {
      this.history.shift()
    }

    this.saveHistory()
  }

  /**
   * Obtiene el historial completo
   */
  getHistory() {
    return [...this.history]
  }

  /**
   * Obtiene la última entrada
   */
  getLastEntry() {
    return this.history[this.history.length - 1] || null
  }

  /**
   * Obtiene la entrada anterior
   */
  getPreviousEntry() {
    return this.history[this.history.length - 2] || null
  }

  /**
   * Limpia el historial
   */
  clear() {
    this.history = []
    this.saveHistory()
  }
}

// Instancias globales
const storageManager = new StorageManager()
const userPreferences = new UserPreferences(storageManager)
const shoppingCart = new ShoppingCart(storageManager)
const navigationHistory = new NavigationHistory(storageManager)

// Aplicar preferencias al cargar
document.addEventListener("DOMContentLoaded", () => {
  userPreferences.applyAllPreferences()
})

// Exportar para uso global
window.StorageManager = StorageManager
window.UserPreferences = UserPreferences
window.ShoppingCart = ShoppingCart
window.NavigationHistory = NavigationHistory
window.storageManager = storageManager
window.userPreferences = userPreferences
window.shoppingCart = shoppingCart
window.navigationHistory = navigationHistory

console.log("[v0] Sistema de almacenamiento inicializado")
