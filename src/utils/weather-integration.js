/**
 * Integración con API del clima para recomendaciones contextuales
 * Sugiere platos según el clima actual
 */

class WeatherIntegration {
  constructor() {
    this.apiKey = "demo-weather-key" // En producción usar variable de entorno
    this.baseUrl = "https://api.openweathermap.org/data/2.5"
    this.cache = new Map()
    this.cacheDuration = 10 * 60 * 1000 // 10 minutos
  }

  /**
   * Obtiene el clima actual para una ciudad
   */
  async getCurrentWeather(city = "Madrid") {
    const cacheKey = `weather_${city}`

    // Verificar cache
    if (this.cache.has(cacheKey)) {
      const cached = this.cache.get(cacheKey)
      if (Date.now() - cached.timestamp < this.cacheDuration) {
        console.log("[v0] Usando clima desde cache")
        return cached.data
      }
    }

    try {
      const response = await fetch(`${this.baseUrl}/weather?q=${city}&appid=${this.apiKey}&units=metric&lang=es`)

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const weatherData = await response.json()

      // Procesar datos del clima
      const processedWeather = this.processWeatherData(weatherData)

      // Guardar en cache
      this.cache.set(cacheKey, {
        data: processedWeather,
        timestamp: Date.now(),
      })

      console.log("[v0] Clima obtenido exitosamente:", processedWeather.condition)
      return processedWeather
    } catch (error) {
      console.warn("[v0] Error al obtener clima real, usando datos simulados:", error)
      return this.getMockWeatherData(city)
    }
  }

  /**
   * Procesa datos de la API del clima
   */
  processWeatherData(data) {
    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      condition: data.weather[0].main.toLowerCase(),
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      visibility: data.visibility / 1000, // Convertir a km
      timestamp: Date.now(),
    }
  }

  /**
   * Genera datos de clima simulados para desarrollo
   */
  getMockWeatherData(city) {
    const conditions = ["clear", "clouds", "rain", "snow", "thunderstorm"]
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)]

    return {
      city: city,
      country: "ES",
      temperature: Math.floor(Math.random() * 30) + 5, // 5-35°C
      feelsLike: Math.floor(Math.random() * 30) + 5,
      humidity: Math.floor(Math.random() * 60) + 40, // 40-100%
      condition: randomCondition,
      description: this.getConditionDescription(randomCondition),
      icon: this.getConditionIcon(randomCondition),
      windSpeed: Math.random() * 20, // 0-20 m/s
      pressure: Math.floor(Math.random() * 100) + 1000, // 1000-1100 hPa
      visibility: Math.random() * 10 + 5, // 5-15 km
      timestamp: Date.now(),
    }
  }

  /**
   * Obtiene descripción de la condición climática
   */
  getConditionDescription(condition) {
    const descriptions = {
      clear: "cielo despejado",
      clouds: "parcialmente nublado",
      rain: "lluvia ligera",
      snow: "nevando",
      thunderstorm: "tormenta eléctrica",
    }
    return descriptions[condition] || "clima variable"
  }

  /**
   * Obtiene icono de la condición climática
   */
  getConditionIcon(condition) {
    const icons = {
      clear: "01d",
      clouds: "02d",
      rain: "10d",
      snow: "13d",
      thunderstorm: "11d",
    }
    return icons[condition] || "01d"
  }

  /**
   * Genera recomendaciones de platos basadas en el clima
   */
  async getWeatherBasedRecommendations() {
    try {
      const weather = await this.getCurrentWeather()
      return this.generateFoodRecommendations(weather)
    } catch (error) {
      console.warn("[v0] Error al generar recomendaciones climáticas:", error)
      return this.getDefaultRecommendations()
    }
  }

  /**
   * Genera recomendaciones de comida según el clima
   */
  generateFoodRecommendations(weather) {
    const recommendations = {
      title: `Recomendaciones para ${weather.temperature}°C`,
      subtitle: `Perfecto para un día ${weather.description}`,
      dishes: [],
    }

    // Lógica de recomendaciones basada en temperatura y condición
    if (weather.temperature < 10) {
      // Clima frío
      recommendations.dishes = [
        {
          name: "Sopa de Calabaza Asada",
          reason: "Perfecta para entrar en calor",
          icon: "🍲",
          category: "entrantes",
        },
        {
          name: "Cordero Guisado con Verduras",
          reason: "Plato reconfortante y caliente",
          icon: "🍖",
          category: "principales",
        },
        {
          name: "Chocolate Caliente Artesanal",
          reason: "Para terminar con calidez",
          icon: "☕",
          category: "bebidas",
        },
      ]
    } else if (weather.temperature > 25) {
      // Clima caluroso
      recommendations.dishes = [
        {
          name: "Gazpacho Andaluz",
          reason: "Refrescante y nutritivo",
          icon: "🥒",
          category: "entrantes",
        },
        {
          name: "Ensalada de Pulpo con Cítricos",
          reason: "Ligero y fresco",
          icon: "🐙",
          category: "principales",
        },
        {
          name: "Granizado de Limón",
          reason: "Perfecto para refrescarse",
          icon: "🍋",
          category: "postres",
        },
      ]
    } else {
      // Clima templado
      recommendations.dishes = [
        {
          name: "Carpaccio de Ternera",
          reason: "Equilibrado para el clima actual",
          icon: "🥩",
          category: "entrantes",
        },
        {
          name: "Lubina a la Plancha",
          reason: "Ligero pero satisfactorio",
          icon: "🐟",
          category: "principales",
        },
        {
          name: "Tarta de Queso con Frutos Rojos",
          reason: "Dulce final perfecto",
          icon: "🍰",
          category: "postres",
        },
      ]
    }

    // Ajustes por condición climática
    if (weather.condition === "rain") {
      recommendations.subtitle += " - Ideal para disfrutar desde nuestro acogedor interior"
      recommendations.dishes.unshift({
        name: "Vino Tinto Reserva",
        reason: "Perfecto para días lluviosos",
        icon: "🍷",
        category: "bebidas",
      })
    }

    return recommendations
  }

  /**
   * Recomendaciones por defecto
   */
  getDefaultRecommendations() {
    return {
      title: "Recomendaciones del Chef",
      subtitle: "Nuestras especialidades de temporada",
      dishes: [
        {
          name: "Plato del Día",
          reason: "Preparado con ingredientes frescos",
          icon: "⭐",
          category: "principales",
        },
      ],
    }
  }

  /**
   * Obtiene widget del clima para mostrar en la UI
   */
  async getWeatherWidget() {
    try {
      const weather = await this.getCurrentWeather()

      return {
        temperature: weather.temperature,
        condition: weather.description,
        icon: weather.icon,
        city: weather.city,
        recommendations: await this.getWeatherBasedRecommendations(),
      }
    } catch (error) {
      console.warn("[v0] Error al generar widget del clima:", error)
      return null
    }
  }
}

// Instancia global
const weatherIntegration = new WeatherIntegration()

// Exportar para uso global
window.WeatherIntegration = WeatherIntegration
window.weatherIntegration = weatherIntegration

console.log("[v0] Integración del clima inicializada")
