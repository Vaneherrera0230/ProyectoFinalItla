/**
 * Optimizaciones de rendimiento y experiencia de usuario
 * Lazy loading, cache, y mejoras de performance
 */

class PerformanceOptimizer {
  constructor() {
    this.imageObserver = null
    this.componentCache = new Map()
    this.loadingStates = new Set()

    this.init()
  }

  /**
   * Inicializa las optimizaciones de rendimiento
   */
  init() {
    console.log("[v0] Inicializando optimizaciones de rendimiento...")

    // Configurar lazy loading de imágenes
    this.setupLazyLoading()

    // Optimizar scroll
    this.optimizeScrolling()

    // Precargar recursos críticos
    this.preloadCriticalResources()

    // Configurar service worker para cache
    this.setupServiceWorker()

    // Monitorear rendimiento
    this.monitorPerformance()
  }

  /**
   * Configura lazy loading para imágenes
   */
  setupLazyLoading() {
    if ("IntersectionObserver" in window) {
      this.imageObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target
              this.loadImage(img)
              this.imageObserver.unobserve(img)
            }
          })
        },
        {
          rootMargin: "50px 0px",
          threshold: 0.01,
        },
      )

      // Observar todas las imágenes lazy
      this.observeLazyImages()
    } else {
      // Fallback para navegadores sin soporte
      this.loadAllImages()
    }
  }

  /**
   * Observa imágenes para lazy loading
   */
  observeLazyImages() {
    const lazyImages = document.querySelectorAll("img[data-src]")
    lazyImages.forEach((img) => {
      this.imageObserver.observe(img)
    })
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
   * Carga todas las imágenes (fallback)
   */
  loadAllImages() {
    const lazyImages = document.querySelectorAll("img[data-src]")
    lazyImages.forEach((img) => {
      img.src = img.dataset.src
      img.removeAttribute("data-src")
    })
  }

  /**
   * Optimiza el scroll con throttling
   */
  optimizeScrolling() {
    let ticking = false

    const updateScrollEffects = () => {
      const scrollY = window.scrollY

      // Efecto parallax sutil en hero
      const hero = document.querySelector(".hero-section")
      if (hero) {
        hero.style.transform = `translateY(${scrollY * 0.5}px)`
      }

      // Navbar transparente/sólido
      const navbar = document.getElementById("navbar")
      if (navbar) {
        if (scrollY > 100) {
          navbar.classList.add("scrolled")
        } else {
          navbar.classList.remove("scrolled")
        }
      }

      ticking = false
    }

    const requestScrollUpdate = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffects)
        ticking = true
      }
    }

    window.addEventListener("scroll", requestScrollUpdate, { passive: true })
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

  /**
   * Configura service worker para cache
   */
  setupServiceWorker() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("[v0] Service Worker registrado:", registration)
        })
        .catch((error) => {
          console.log("[v0] Error al registrar Service Worker:", error)
        })
    }
  }

  /**
   * Monitorea métricas de rendimiento
   */
  monitorPerformance() {
    // Web Vitals
    if ("PerformanceObserver" in window) {
      // Largest Contentful Paint
      new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const lastEntry = entries[entries.length - 1]
        console.log("[v0] LCP:", lastEntry.startTime)
      }).observe({ entryTypes: ["largest-contentful-paint"] })

      // First Input Delay
      new PerformanceObserver((list) => {
        const entries = list.getEntries()
        entries.forEach((entry) => {
          console.log("[v0] FID:", entry.processingStart - entry.startTime)
        })
      }).observe({ entryTypes: ["first-input"] })

      // Cumulative Layout Shift
      new PerformanceObserver((list) => {
        let clsValue = 0
        const entries = list.getEntries()
        entries.forEach((entry) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value
          }
        })
        console.log("[v0] CLS:", clsValue)
      }).observe({ entryTypes: ["layout-shift"] })
    }
  }

  /**
   * Optimiza carga de componentes
   */
  async loadComponentOptimized(componentName) {
    if (this.componentCache.has(componentName)) {
      return this.componentCache.get(componentName)
    }

    if (this.loadingStates.has(componentName)) {
      // Esperar a que termine la carga en curso
      return new Promise((resolve) => {
        const checkLoaded = () => {
          if (this.componentCache.has(componentName)) {
            resolve(this.componentCache.get(componentName))
          } else {
            setTimeout(checkLoaded, 50)
          }
        }
        checkLoaded()
      })
    }

    this.loadingStates.add(componentName)

    try {
      // Simular carga de componente
      const component = await this.loadComponent(componentName)
      this.componentCache.set(componentName, component)
      return component
    } finally {
      this.loadingStates.delete(componentName)
    }
  }

  /**
   * Carga componente (simulado)
   */
  async loadComponent(componentName) {
    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 100))
    return `Component: ${componentName}`
  }

  /**
   * Debounce para optimizar eventos frecuentes
   */
  debounce(func, wait) {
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

  /**
   * Throttle para limitar frecuencia de ejecución
   */
  throttle(func, limit) {
    let inThrottle
    return function (...args) {
      if (!inThrottle) {
        func.apply(this, args)
        inThrottle = true
        setTimeout(() => (inThrottle = false), limit)
      }
    }
  }

  /**
   * Optimiza imágenes dinámicamente
   */
  optimizeImage(src, width, height) {
    // En un entorno real, esto se conectaría con un servicio de optimización de imágenes
    const optimizedSrc = src.includes("placeholder.svg") ? `${src}&width=${width}&height=${height}` : src

    return optimizedSrc
  }

  /**
   * Limpia cache cuando sea necesario
   */
  clearCache() {
    this.componentCache.clear()
    console.log("[v0] Cache de componentes limpiado")
  }

  /**
   * Obtiene estadísticas de rendimiento
   */
  getPerformanceStats() {
    const navigation = performance.getEntriesByType("navigation")[0]

    return {
      domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
      loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
      totalLoadTime: navigation.loadEventEnd - navigation.fetchStart,
      cacheHits: this.componentCache.size,
      memoryUsage: performance.memory
        ? {
            used: Math.round(performance.memory.usedJSHeapSize / 1048576),
            total: Math.round(performance.memory.totalJSHeapSize / 1048576),
            limit: Math.round(performance.memory.jsHeapSizeLimit / 1048576),
          }
        : null,
    }
  }
}

// Service Worker para cache offline
const serviceWorkerCode = `
const CACHE_NAME = 'sabores-estilo-v1'
const urlsToCache = [
  '/',
  '/src/main.js',
  '/src/styles/responsive.css',
  './public/elegant-restaurant.png',
  'https://cdn.tailwindcss.com',
  'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@latest/dist/tf.min.js'
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  )
})

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response
        }
        return fetch(event.request)
      })
  )
})
`

// Crear service worker file
const createServiceWorker = () => {
  const blob = new Blob([serviceWorkerCode], { type: "application/javascript" })
  const url = URL.createObjectURL(blob)

  // En un entorno real, esto se guardaría como /sw.js
  console.log("[v0] Service Worker code ready")
}

// Inicializar optimizador de rendimiento
const performanceOptimizer = new PerformanceOptimizer()

// Exportar para uso global
window.PerformanceOptimizer = PerformanceOptimizer
window.performanceOptimizer = performanceOptimizer

// Crear service worker
createServiceWorker()

console.log("[v0] Optimizaciones de rendimiento inicializadas")
