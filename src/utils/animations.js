/**
 * Sistema de animaciones y transiciones avanzadas
 * Implementa animaciones fluidas y efectos visuales
 */

/**
 * Clase para manejar animaciones de elementos
 */
class AnimationManager {
  constructor() {
    this.observers = new Map()
    this.animationQueue = []
    this.isProcessing = false

    // Configurar Intersection Observer para animaciones on-scroll
    this.setupScrollAnimations()

    console.log("[v0] Animation Manager inicializado")
  }

  /**
   * Configura animaciones basadas en scroll
   */
  setupScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    this.scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.triggerScrollAnimation(entry.target)
        }
      })
    }, observerOptions)
  }

  /**
   * Registra elementos para animación en scroll
   */
  observeElements(selector) {
    const elements = document.querySelectorAll(selector)
    elements.forEach((element) => {
      this.scrollObserver.observe(element)
    })
  }

  /**
   * Dispara animación cuando el elemento entra en viewport
   */
  triggerScrollAnimation(element) {
    const animationType = element.dataset.animation || "fadeInUp"
    const delay = Number.parseInt(element.dataset.delay) || 0

    setTimeout(() => {
      element.classList.add("animate-in", animationType)
    }, delay)

    // Dejar de observar el elemento
    this.scrollObserver.unobserve(element)
  }

  /**
   * Animación de fade in con dirección
   */
  fadeIn(element, direction = "up", duration = 600) {
    return new Promise((resolve) => {
      element.style.opacity = "0"
      element.style.transform = this.getTransformForDirection(direction, 30)
      element.style.transition = `all ${duration}ms ease-out`

      // Forzar reflow
      element.offsetHeight

      element.style.opacity = "1"
      element.style.transform = "translate3d(0, 0, 0)"

      setTimeout(resolve, duration)
    })
  }

  /**
   * Animación de slide
   */
  slideIn(element, direction = "left", duration = 500) {
    return new Promise((resolve) => {
      const distance = direction === "left" || direction === "right" ? "100%" : "100%"
      const axis = direction === "left" || direction === "right" ? "X" : "Y"
      const sign = direction === "left" || direction === "up" ? "-" : ""

      element.style.transform = `translate${axis}(${sign}${distance})`
      element.style.transition = `transform ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`

      // Forzar reflow
      element.offsetHeight

      element.style.transform = "translate3d(0, 0, 0)"

      setTimeout(resolve, duration)
    })
  }

  /**
   * Animación de escala
   */
  scaleIn(element, duration = 400) {
    return new Promise((resolve) => {
      element.style.transform = "scale(0.8)"
      element.style.opacity = "0"
      element.style.transition = `all ${duration}ms cubic-bezier(0.34, 1.56, 0.64, 1)`

      // Forzar reflow
      element.offsetHeight

      element.style.transform = "scale(1)"
      element.style.opacity = "1"

      setTimeout(resolve, duration)
    })
  }

  /**
   * Animación de rotación
   */
  rotate(element, degrees = 360, duration = 1000) {
    return new Promise((resolve) => {
      element.style.transition = `transform ${duration}ms ease-in-out`
      element.style.transform = `rotate(${degrees}deg)`

      setTimeout(() => {
        element.style.transform = "rotate(0deg)"
        resolve()
      }, duration)
    })
  }

  /**
   * Animación de pulso
   */
  pulse(element, scale = 1.1, duration = 300) {
    return new Promise((resolve) => {
      element.style.transition = `transform ${duration}ms ease-in-out`
      element.style.transform = `scale(${scale})`

      setTimeout(() => {
        element.style.transform = "scale(1)"
        setTimeout(resolve, duration)
      }, duration)
    })
  }

  /**
   * Animación de shake
   */
  shake(element, intensity = 10, duration = 500) {
    return new Promise((resolve) => {
      const keyframes = []
      const steps = 10

      for (let i = 0; i <= steps; i++) {
        const progress = i / steps
        const offset = Math.sin(progress * Math.PI * 4) * intensity * (1 - progress)
        keyframes.push({
          transform: `translateX(${offset}px)`,
          offset: progress,
        })
      }

      element
        .animate(keyframes, {
          duration,
          easing: "ease-out",
        })
        .addEventListener("finish", resolve)
    })
  }

  /**
   * Animación de typing effect
   */
  typeWriter(element, text, speed = 50) {
    return new Promise((resolve) => {
      element.textContent = ""
      let i = 0

      const typeInterval = setInterval(() => {
        if (i < text.length) {
          element.textContent += text.charAt(i)
          i++
        } else {
          clearInterval(typeInterval)
          resolve()
        }
      }, speed)
    })
  }

  /**
   * Animación de contador
   */
  countUp(element, start = 0, end = 100, duration = 2000) {
    return new Promise((resolve) => {
      const startTime = performance.now()
      const range = end - start

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)

        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3)
        const currentValue = Math.round(start + range * easeOut)

        element.textContent = currentValue

        if (progress < 1) {
          requestAnimationFrame(updateCounter)
        } else {
          resolve()
        }
      }

      requestAnimationFrame(updateCounter)
    })
  }

  /**
   * Animación de morphing de formas
   */
  morphPath(svgPath, newPath, duration = 1000) {
    return new Promise((resolve) => {
      const currentPath = svgPath.getAttribute("d")

      svgPath
        .animate([{ d: currentPath }, { d: newPath }], {
          duration,
          easing: "ease-in-out",
          fill: "forwards",
        })
        .addEventListener("finish", resolve)
    })
  }

  /**
   * Animación de partículas
   */
  createParticleEffect(container, options = {}) {
    const defaults = {
      count: 20,
      colors: ["#8B4513", "#D2691E", "#F4A460"],
      size: { min: 2, max: 6 },
      speed: { min: 1, max: 3 },
      life: 3000,
    }

    const config = { ...defaults, ...options }

    for (let i = 0; i < config.count; i++) {
      setTimeout(() => {
        this.createParticle(container, config)
      }, i * 100)
    }
  }

  /**
   * Crea una partícula individual
   */
  createParticle(container, config) {
    const particle = document.createElement("div")
    const size = this.randomBetween(config.size.min, config.size.max)
    const color = config.colors[Math.floor(Math.random() * config.colors.length)]
    const speed = this.randomBetween(config.speed.min, config.speed.max)

    particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
        `

    // Posición inicial aleatoria
    const startX = Math.random() * container.offsetWidth
    const startY = container.offsetHeight

    particle.style.left = startX + "px"
    particle.style.top = startY + "px"

    container.appendChild(particle)

    // Animar partícula
    const animation = particle.animate(
      [
        {
          transform: "translate(0, 0) scale(1)",
          opacity: 1,
        },
        {
          transform: `translate(${this.randomBetween(-100, 100)}px, -${container.offsetHeight + 100}px) scale(0)`,
          opacity: 0,
        },
      ],
      {
        duration: config.life,
        easing: "ease-out",
      },
    )

    animation.addEventListener("finish", () => {
      particle.remove()
    })
  }

  /**
   * Animación de loading dots
   */
  animateLoadingDots(container, dotCount = 3) {
    container.innerHTML = ""
    const dots = []

    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement("div")
      dot.className = "loading-dot"
      dot.style.cssText = `
                width: 8px;
                height: 8px;
                background: var(--primary);
                border-radius: 50%;
                display: inline-block;
                margin: 0 2px;
                animation: loadingDot 1.4s infinite ease-in-out both;
                animation-delay: ${i * 0.16}s;
            `

      container.appendChild(dot)
      dots.push(dot)
    }

    // Añadir keyframes si no existen
    if (!document.querySelector("#loading-dot-keyframes")) {
      const style = document.createElement("style")
      style.id = "loading-dot-keyframes"
      style.textContent = `
                @keyframes loadingDot {
                    0%, 80%, 100% {
                        transform: scale(0);
                        opacity: 0.5;
                    }
                    40% {
                        transform: scale(1);
                        opacity: 1;
                    }
                }
            `
      document.head.appendChild(style)
    }

    return dots
  }

  /**
   * Animación de progreso circular
   */
  animateCircularProgress(element, percentage, duration = 1000) {
    return new Promise((resolve) => {
      const circle = element.querySelector("circle")
      const radius = circle.r.baseVal.value
      const circumference = 2 * Math.PI * radius

      circle.style.strokeDasharray = circumference
      circle.style.strokeDashoffset = circumference

      const targetOffset = circumference - (percentage / 100) * circumference

      circle
        .animate([{ strokeDashoffset: circumference }, { strokeDashoffset: targetOffset }], {
          duration,
          easing: "ease-out",
          fill: "forwards",
        })
        .addEventListener("finish", resolve)
    })
  }

  /**
   * Utilidades
   */
  getTransformForDirection(direction, distance) {
    const transforms = {
      up: `translate3d(0, ${distance}px, 0)`,
      down: `translate3d(0, -${distance}px, 0)`,
      left: `translate3d(${distance}px, 0, 0)`,
      right: `translate3d(-${distance}px, 0, 0)`,
    }
    return transforms[direction] || transforms.up
  }

  randomBetween(min, max) {
    return Math.random() * (max - min) + min
  }

  /**
   * Limpia todas las animaciones
   */
  cleanup() {
    this.scrollObserver?.disconnect()
    this.observers.clear()
    this.animationQueue = []
  }
}

/**
 * Efectos especiales para el restaurante
 */
class RestaurantEffects {
  constructor(animationManager) {
    this.am = animationManager
  }

  /**
   * Efecto de humo para platos calientes
   */
  createSteamEffect(element) {
    const steam = document.createElement("div")
    steam.className = "steam-effect"
    steam.style.cssText = `
            position: absolute;
            top: -20px;
            left: 50%;
            transform: translateX(-50%);
            width: 40px;
            height: 40px;
            pointer-events: none;
            z-index: 10;
        `

    element.style.position = "relative"
    element.appendChild(steam)

    // Crear partículas de vapor
    setInterval(() => {
      this.createSteamParticle(steam)
    }, 500)
  }

  createSteamParticle(container) {
    const particle = document.createElement("div")
    particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            bottom: 0;
            left: ${Math.random() * 100}%;
        `

    container.appendChild(particle)

    particle
      .animate(
        [
          {
            transform: "translateY(0) scale(1)",
            opacity: 0.6,
          },
          {
            transform: "translateY(-40px) scale(0)",
            opacity: 0,
          },
        ],
        {
          duration: 2000,
          easing: "ease-out",
        },
      )
      .addEventListener("finish", () => {
        particle.remove()
      })
  }

  /**
   * Efecto de brillo para elementos premium
   */
  addShimmerEffect(element) {
    element.style.position = "relative"
    element.style.overflow = "hidden"

    const shimmer = document.createElement("div")
    shimmer.style.cssText = `
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
            animation: shimmer 2s infinite;
        `

    element.appendChild(shimmer)

    // Añadir keyframes si no existen
    if (!document.querySelector("#shimmer-keyframes")) {
      const style = document.createElement("style")
      style.id = "shimmer-keyframes"
      style.textContent = `
                @keyframes shimmer {
                    0% { left: -100%; }
                    100% { left: 100%; }
                }
            `
      document.head.appendChild(style)
    }
  }

  /**
   * Efecto de rating con estrellas animadas
   */
  animateStarRating(container, rating, maxStars = 5) {
    container.innerHTML = ""

    for (let i = 0; i < maxStars; i++) {
      const star = document.createElement("span")
      star.textContent = "★"
      star.style.cssText = `
                color: ${i < rating ? "#FFD700" : "#DDD"};
                font-size: 1.2em;
                display: inline-block;
                transform: scale(0);
                transition: all 0.3s ease;
            `

      container.appendChild(star)

      // Animar entrada con delay
      setTimeout(() => {
        star.style.transform = "scale(1)"
      }, i * 100)
    }
  }

  /**
   * Efecto de hover para tarjetas de platos
   */
  enhanceDishCards() {
    const cards = document.querySelectorAll(".menu-item-card")

    cards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        this.am.scaleIn(card.querySelector("img"), 200)
        this.addShimmerEffect(card)
      })

      card.addEventListener("mouseleave", () => {
        const shimmer = card.querySelector('div[style*="shimmer"]')
        if (shimmer) shimmer.remove()
      })
    })
  }
}

// Instancia global del manager de animaciones
const animationManager = new AnimationManager()
const restaurantEffects = new RestaurantEffects(animationManager)

// Exportar para uso global
window.AnimationManager = AnimationManager
window.RestaurantEffects = RestaurantEffects
window.animationManager = animationManager
window.restaurantEffects = restaurantEffects

// Auto-inicializar animaciones en elementos existentes
document.addEventListener("DOMContentLoaded", () => {
  // Observar elementos con data-animation
  animationManager.observeElements("[data-animation]")

  // Mejorar tarjetas de platos cuando se carguen
  const observer = new MutationObserver(() => {
    restaurantEffects.enhanceDishCards()
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  })
})

console.log("[v0] Sistema de animaciones inicializado")
