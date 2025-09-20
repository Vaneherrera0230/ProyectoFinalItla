/**
 * Sistema avanzado de reservas con integración de APIs externas
 * Maneja disponibilidad en tiempo real, notificaciones y validaciones
 */

/**
 * Gestor de reservas con integración externa
 */
class ReservationManager {
  constructor() {
    this.apiEndpoint = "https://api.restaurant-booking.com/v1" // API externa simulada
    this.localStorageKey = "restaurant_reservations"
    this.availabilityCache = new Map()
    this.notificationQueue = []
  }

  /**
   * Obtiene disponibilidad en tiempo real desde API externa
   */
  async getAvailability(date, partySize = 2) {
    const cacheKey = `${date}_${partySize}`

    // Verificar cache primero
    if (this.availabilityCache.has(cacheKey)) {
      const cached = this.availabilityCache.get(cacheKey)
      if (Date.now() - cached.timestamp < 60000) {
        // Cache por 1 minuto
        console.log("[v0] Usando disponibilidad desde cache")
        return cached.data
      }
    }

    try {
      // Simular llamada a API externa de reservas
      const availability = await this.fetchAvailabilityFromAPI(date, partySize)

      // Guardar en cache
      this.availabilityCache.set(cacheKey, {
        data: availability,
        timestamp: Date.now(),
      })

      return availability
    } catch (error) {
      console.warn("[v0] Error al obtener disponibilidad, usando datos locales:", error)
      return this.generateMockAvailability(date, partySize)
    }
  }

  /**
   * Simula llamada a API externa de disponibilidad
   */
  async fetchAvailabilityFromAPI(date, partySize) {
    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 800))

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

    const selectedDate = new Date(date)
    const dayOfWeek = selectedDate.getDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

    return timeSlots.map((time) => {
      // Lógica de disponibilidad más realista
      let availability = Math.random()

      // Fines de semana más ocupados
      if (isWeekend) availability *= 0.7

      // Horas pico más ocupadas
      if (time >= "20:00" && time <= "21:30") availability *= 0.6

      // Grupos grandes más difíciles de acomodar
      if (partySize >= 6) availability *= 0.5

      let status, tablesAvailable
      if (availability > 0.7) {
        status = "available"
        tablesAvailable = Math.floor(Math.random() * 8) + 3
      } else if (availability > 0.3) {
        status = "limited"
        tablesAvailable = Math.floor(Math.random() * 3) + 1
      } else {
        status = "full"
        tablesAvailable = 0
      }

      return {
        time,
        status,
        tablesAvailable,
        canBook: status !== "full",
        estimatedWaitTime: status === "limited" ? Math.floor(Math.random() * 30) + 15 : 0,
      }
    })
  }

  /**
   * Genera disponibilidad mock para fallback
   */
  generateMockAvailability(date, partySize) {
    console.log("[v0] Generando disponibilidad mock")
    return this.fetchAvailabilityFromAPI(date, partySize)
  }

  /**
   * Crea una nueva reserva con validación avanzada
   */
  async createReservation(reservationData) {
    console.log("[v0] Creando reserva:", reservationData)

    // Validar disponibilidad antes de crear
    const availability = await this.getAvailability(reservationData.date, Number.parseInt(reservationData.guests))
    const timeSlot = availability.find((slot) => slot.time === reservationData.time)

    if (!timeSlot || !timeSlot.canBook) {
      throw new Error("El horario seleccionado ya no está disponible")
    }

    // Simular creación en API externa
    try {
      const reservation = await this.submitToExternalAPI(reservationData)

      // Guardar localmente como backup
      this.saveReservationLocally(reservation)

      // Programar notificaciones
      this.scheduleNotifications(reservation)

      // Limpiar cache de disponibilidad
      this.clearAvailabilityCache(reservationData.date)

      return reservation
    } catch (error) {
      console.error("[v0] Error al crear reserva en API externa:", error)
      throw new Error("No se pudo procesar la reserva. Por favor, intenta de nuevo.")
    }
  }

  /**
   * Envía reserva a API externa
   */
  async submitToExternalAPI(reservationData) {
    // Simular llamada a API externa
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Simular 95% de éxito
    if (Math.random() < 0.05) {
      throw new Error("Error del servidor externo")
    }

    const reservation = {
      id: `RES-${Date.now()}`,
      confirmationCode: this.generateConfirmationCode(),
      ...reservationData,
      status: "confirmed",
      createdAt: new Date().toISOString(),
      estimatedDuration: this.calculateEstimatedDuration(reservationData.guests),
      specialRequests: this.processSpecialRequests(reservationData),
    }

    console.log("[v0] Reserva creada exitosamente:", reservation.id)
    return reservation
  }

  /**
   * Genera código de confirmación único
   */
  generateConfirmationCode() {
    return Math.random().toString(36).substr(2, 8).toUpperCase()
  }

  /**
   * Calcula duración estimada de la comida
   */
  calculateEstimatedDuration(guests) {
    const baseTime = 90 // 1.5 horas base
    const additionalTime = Math.max(0, (Number.parseInt(guests) - 2) * 15) // 15 min por persona adicional
    return baseTime + additionalTime
  }

  /**
   * Procesa solicitudes especiales
   */
  processSpecialRequests(reservationData) {
    const requests = []

    if (reservationData.preferences && reservationData.preferences.length > 0) {
      requests.push(`Preferencias dietéticas: ${reservationData.preferences.join(", ")}`)
    }

    if (reservationData.comments && reservationData.comments.trim()) {
      requests.push(`Comentarios: ${reservationData.comments.trim()}`)
    }

    return requests
  }

  /**
   * Guarda reserva localmente como backup
   */
  saveReservationLocally(reservation) {
    try {
      const existingReservations = JSON.parse(localStorage.getItem(this.localStorageKey) || "[]")
      existingReservations.push(reservation)
      localStorage.setItem(this.localStorageKey, JSON.stringify(existingReservations))
      console.log("[v0] Reserva guardada localmente como backup")
    } catch (error) {
      console.warn("[v0] Error al guardar reserva localmente:", error)
    }
  }

  /**
   * Programa notificaciones para la reserva
   */
  scheduleNotifications(reservation) {
    const reservationDate = new Date(`${reservation.date}T${reservation.time}`)
    const now = new Date()

    // Notificación 24 horas antes
    const oneDayBefore = new Date(reservationDate.getTime() - 24 * 60 * 60 * 1000)
    if (oneDayBefore > now) {
      this.scheduleNotification(oneDayBefore, {
        type: "reminder",
        title: "Recordatorio de Reserva",
        message: `Tu reserva en Sabores y Estilo es mañana a las ${reservation.time}`,
        reservationId: reservation.id,
      })
    }

    // Notificación 2 horas antes
    const twoHoursBefore = new Date(reservationDate.getTime() - 2 * 60 * 60 * 1000)
    if (twoHoursBefore > now) {
      this.scheduleNotification(twoHoursBefore, {
        type: "final_reminder",
        title: "Tu reserva es pronto",
        message: `Tu mesa estará lista en 2 horas. ¡Te esperamos!`,
        reservationId: reservation.id,
      })
    }
  }

  /**
   * Programa una notificación individual
   */
  scheduleNotification(date, notification) {
    const delay = date.getTime() - Date.now()
    if (delay > 0) {
      setTimeout(() => {
        this.showNotification(notification)
      }, delay)

      console.log(`[v0] Notificación programada para ${date.toLocaleString()}`)
    }
  }

  /**
   * Muestra notificación al usuario
   */
  showNotification(notification) {
    // Usar Web Notifications API si está disponible
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(notification.title, {
        body: notification.message,
        icon: "./public/elegant-restaurant.png",
        badge: "./public/elegant-restaurant.png",
      })
    } else {
      // Fallback a notificación en la UI
      this.showInAppNotification(notification)
    }
  }

  /**
   * Muestra notificación dentro de la aplicación
   */
  showInAppNotification(notification) {
    const notificationEl = document.createElement("div")
    notificationEl.className = "fixed top-4 right-4 bg-primary text-white p-4 rounded-lg shadow-lg z-50 max-w-sm"
    notificationEl.innerHTML = `
      <div class="flex items-start">
        <div class="flex-1">
          <h4 class="font-semibold">${notification.title}</h4>
          <p class="text-sm opacity-90">${notification.message}</p>
        </div>
        <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-white hover:text-gray-200">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
    `

    document.body.appendChild(notificationEl)

    // Auto-remove después de 5 segundos
    setTimeout(() => {
      if (document.body.contains(notificationEl)) {
        notificationEl.remove()
      }
    }, 5000)
  }

  /**
   * Limpia cache de disponibilidad para una fecha
   */
  clearAvailabilityCache(date) {
    const keysToDelete = []
    for (const key of this.availabilityCache.keys()) {
      if (key.startsWith(date)) {
        keysToDelete.push(key)
      }
    }
    keysToDelete.forEach((key) => this.availabilityCache.delete(key))
  }

  /**
   * Obtiene reservas del usuario desde localStorage
   */
  getUserReservations(email) {
    try {
      const allReservations = JSON.parse(localStorage.getItem(this.localStorageKey) || "[]")
      return allReservations.filter((res) => res.email === email)
    } catch (error) {
      console.warn("[v0] Error al obtener reservas del usuario:", error)
      return []
    }
  }

  /**
   * Cancela una reserva
   */
  async cancelReservation(reservationId, reason = "") {
    try {
      // Simular cancelación en API externa
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Actualizar estado local
      const reservations = JSON.parse(localStorage.getItem(this.localStorageKey) || "[]")
      const updatedReservations = reservations.map((res) =>
        res.id === reservationId
          ? { ...res, status: "cancelled", cancelledAt: new Date().toISOString(), cancelReason: reason }
          : res,
      )
      localStorage.setItem(this.localStorageKey, JSON.stringify(updatedReservations))

      console.log(`[v0] Reserva ${reservationId} cancelada`)
      return true
    } catch (error) {
      console.error("[v0] Error al cancelar reserva:", error)
      throw new Error("No se pudo cancelar la reserva")
    }
  }

  /**
   * Solicita permisos de notificación
   */
  async requestNotificationPermission() {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission()
      console.log(`[v0] Permisos de notificación: ${permission}`)
      return permission === "granted"
    }
    return false
  }
}

// Instancia global del gestor de reservas
const reservationManager = new ReservationManager()

// Exportar para uso global
window.ReservationManager = ReservationManager
window.reservationManager = reservationManager

console.log("[v0] Sistema de reservas avanzado inicializado")
