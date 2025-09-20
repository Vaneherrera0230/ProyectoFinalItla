/**
 * Sistema de IA para recomendaciones personalizadas usando TensorFlow.js
 * Analiza preferencias del usuario y genera sugerencias inteligentes
 */

// Importar TensorFlow.js desde CDN (se carga en index.html)
const tf = window.tf

class AIRecommendationEngine {
  constructor() {
    this.model = null
    this.isModelLoaded = false
    this.userPreferences = new Map()
    this.dishEmbeddings = new Map()
    this.trainingData = []

    // Inicializar cuando TensorFlow esté disponible
    this.initializeWhenReady()
  }

  /**
   * Inicializa el sistema cuando TensorFlow.js esté listo
   */
  async initializeWhenReady() {
    // Esperar a que TensorFlow.js esté disponible
    const checkTensorFlow = () => {
      if (typeof tf !== "undefined") {
        console.log("[v0] TensorFlow.js detectado, inicializando IA...")
        this.initializeAI()
      } else {
        setTimeout(checkTensorFlow, 100)
      }
    }
    checkTensorFlow()
  }

  /**
   * Inicializa el sistema de IA
   */
  async initializeAI() {
    try {
      console.log("[v0] Inicializando sistema de recomendaciones IA...")

      // Configurar backend de TensorFlow
      await tf.ready()
      console.log("[v0] TensorFlow.js backend:", tf.getBackend())

      // Cargar o crear modelo
      await this.loadOrCreateModel()

      // Inicializar embeddings de platos
      this.initializeDishEmbeddings()

      // Cargar datos de entrenamiento simulados
      this.loadTrainingData()

      this.isModelLoaded = true
      console.log("[v0] Sistema de IA inicializado correctamente")
    } catch (error) {
      console.error("[v0] Error al inicializar IA:", error)
      this.isModelLoaded = false
    }
  }

  /**
   * Carga o crea el modelo de recomendaciones
   */
  async loadOrCreateModel() {
    try {
      // Intentar cargar modelo guardado
      this.model = await tf.loadLayersModel("localstorage://restaurant-ai-model")
      console.log("[v0] Modelo cargado desde localStorage")
    } catch (error) {
      console.log("[v0] Creando nuevo modelo de IA...")
      this.model = this.createRecommendationModel()
    }
  }

  /**
   * Crea un modelo de red neuronal para recomendaciones
   */
  createRecommendationModel() {
    const model = tf.sequential({
      layers: [
        // Capa de entrada: características del usuario y contexto
        tf.layers.dense({
          inputShape: [20], // 20 características de entrada
          units: 64,
          activation: "relu",
          name: "user_features",
        }),

        // Capas ocultas para aprendizaje de patrones
        tf.layers.dropout({ rate: 0.2 }),
        tf.layers.dense({
          units: 32,
          activation: "relu",
          name: "hidden_layer_1",
        }),

        tf.layers.dropout({ rate: 0.1 }),
        tf.layers.dense({
          units: 16,
          activation: "relu",
          name: "hidden_layer_2",
        }),

        // Capa de salida: puntuaciones de recomendación
        tf.layers.dense({
          units: 10, // Top 10 recomendaciones
          activation: "softmax",
          name: "recommendations",
        }),
      ],
    })

    // Compilar modelo
    model.compile({
      optimizer: tf.train.adam(0.001),
      loss: "categoricalCrossentropy",
      metrics: ["accuracy"],
    })

    console.log("[v0] Modelo de IA creado:", model.summary())
    return model
  }

  /**
   * Inicializa embeddings de platos (representaciones vectoriales)
   */
  initializeDishEmbeddings() {
    const dishes = [
      {
        id: 1,
        name: "Carpaccio de Ternera",
        category: "entrantes",
        cuisine: "italiana",
        ingredients: ["ternera", "rúcula", "parmesano"],
        price: 22.5,
        spiciness: 0,
        vegetarian: false,
      },
      {
        id: 2,
        name: "Gazpacho Andaluz",
        category: "entrantes",
        cuisine: "española",
        ingredients: ["tomate", "pepino", "pimiento"],
        price: 12.0,
        spiciness: 0,
        vegetarian: true,
      },
      {
        id: 3,
        name: "Lubina a la Sal",
        category: "principales",
        cuisine: "mediterránea",
        ingredients: ["lubina", "sal", "hierbas"],
        price: 34.0,
        spiciness: 0,
        vegetarian: false,
      },
      {
        id: 4,
        name: "Paella Valenciana",
        category: "principales",
        cuisine: "española",
        ingredients: ["arroz", "pollo", "verduras"],
        price: 28.0,
        spiciness: 1,
        vegetarian: false,
      },
      {
        id: 5,
        name: "Risotto de Trufa",
        category: "principales",
        cuisine: "italiana",
        ingredients: ["arroz", "trufa", "parmesano"],
        price: 32.0,
        spiciness: 0,
        vegetarian: true,
      },
      {
        id: 6,
        name: "Tarta de Chocolate",
        category: "postres",
        cuisine: "francesa",
        ingredients: ["chocolate", "nata", "frambuesas"],
        price: 14.0,
        spiciness: 0,
        vegetarian: true,
      },
    ]

    dishes.forEach((dish) => {
      // Crear vector de características para cada plato
      const embedding = this.createDishEmbedding(dish)
      this.dishEmbeddings.set(dish.id, {
        ...dish,
        embedding: embedding,
      })
    })

    console.log("[v0] Embeddings de platos inicializados:", this.dishEmbeddings.size)
  }

  /**
   * Crea embedding (vector de características) para un plato
   */
  createDishEmbedding(dish) {
    // Vector de 10 dimensiones que representa las características del plato
    return [
      dish.price / 50.0, // Precio normalizado
      dish.category === "entrantes" ? 1 : 0,
      dish.category === "principales" ? 1 : 0,
      dish.category === "postres" ? 1 : 0,
      dish.cuisine === "española" ? 1 : 0,
      dish.cuisine === "italiana" ? 1 : 0,
      dish.spiciness / 5.0, // Picante normalizado
      dish.vegetarian ? 1 : 0,
      dish.ingredients.length / 10.0, // Complejidad de ingredientes
      Math.random() * 0.1, // Factor de variabilidad
    ]
  }

  /**
   * Carga datos de entrenamiento simulados
   */
  loadTrainingData() {
    this.trainingData = [
      // Formato: [características_usuario, plato_preferido_id]
      {
        userFeatures: [25, 1, 0, 0, 1, 0, 0, 0, 1, 0.8, 0.2, 0.5, 0.3, 0.7, 0.1, 0.9, 0.4, 0.6, 0.8, 0.2],
        preferredDish: 1,
      },
      {
        userFeatures: [30, 0, 1, 0, 0, 1, 1, 0, 0, 0.6, 0.4, 0.7, 0.2, 0.8, 0.3, 0.5, 0.6, 0.4, 0.9, 0.1],
        preferredDish: 3,
      },
      {
        userFeatures: [22, 1, 0, 0, 1, 0, 0, 1, 1, 0.9, 0.1, 0.3, 0.8, 0.4, 0.6, 0.7, 0.2, 0.5, 0.3, 0.8],
        preferredDish: 2,
      },
      // ... más datos de entrenamiento
    ]

    console.log("[v0] Datos de entrenamiento cargados:", this.trainingData.length)
  }

  /**
   * Entrena el modelo con datos de usuario
   */
  async trainModel() {
    if (!this.isModelLoaded || this.trainingData.length === 0) {
      console.warn("[v0] Modelo no listo o sin datos de entrenamiento")
      return
    }

    try {
      console.log("[v0] Entrenando modelo de IA...")

      // Preparar datos de entrenamiento
      const xs = tf.tensor2d(this.trainingData.map((d) => d.userFeatures))
      const ys = tf.oneHot(
        tf.tensor1d(
          this.trainingData.map((d) => d.preferredDish),
          "int32",
        ),
        10,
      )

      // Entrenar modelo
      const history = await this.model.fit(xs, ys, {
        epochs: 50,
        batchSize: 8,
        validationSplit: 0.2,
        verbose: 0,
        callbacks: {
          onEpochEnd: (epoch, logs) => {
            if (epoch % 10 === 0) {
              console.log(`[v0] Época ${epoch}: loss=${logs.loss.toFixed(4)}, accuracy=${logs.acc.toFixed(4)}`)
            }
          },
        },
      })

      // Limpiar tensores
      xs.dispose()
      ys.dispose()

      // Guardar modelo entrenado
      await this.model.save("localstorage://restaurant-ai-model")
      console.log("[v0] Modelo entrenado y guardado")

      return history
    } catch (error) {
      console.error("[v0] Error al entrenar modelo:", error)
    }
  }

  /**
   * Genera recomendaciones personalizadas para un usuario
   */
  async getPersonalizedRecommendations(userProfile) {
    if (!this.isModelLoaded) {
      console.warn("[v0] Modelo de IA no está listo, usando recomendaciones básicas")
      return this.getBasicRecommendations()
    }

    try {
      console.log("[v0] Generando recomendaciones personalizadas...")

      // Crear vector de características del usuario
      const userFeatures = this.createUserFeatureVector(userProfile)

      // Realizar predicción
      const prediction = this.model.predict(tf.tensor2d([userFeatures]))
      const scores = await prediction.data()
      prediction.dispose()

      // Obtener top recomendaciones
      const recommendations = this.getTopRecommendations(scores, userProfile)

      console.log("[v0] Recomendaciones generadas:", recommendations.length)
      return recommendations
    } catch (error) {
      console.error("[v0] Error al generar recomendaciones:", error)
      return this.getBasicRecommendations()
    }
  }

  /**
   * Crea vector de características del usuario
   */
  createUserFeatureVector(userProfile) {
    // Vector de 20 características del usuario y contexto
    return [
      userProfile.age || 30,
      userProfile.vegetarian ? 1 : 0,
      userProfile.vegan ? 1 : 0,
      userProfile.glutenFree ? 1 : 0,
      userProfile.prefersSpicy ? 1 : 0,
      userProfile.prefersSweet ? 1 : 0,
      userProfile.budget / 100.0, // Budget normalizado
      userProfile.isFirstVisit ? 1 : 0,
      userProfile.partySize / 10.0, // Tamaño del grupo normalizado
      new Date().getHours() / 24.0, // Hora del día normalizada
      userProfile.weatherTemp / 40.0, // Temperatura normalizada
      userProfile.isWeekend ? 1 : 0,
      userProfile.previousOrders || 0,
      userProfile.avgRating || 0.5,
      userProfile.prefersLocal ? 1 : 0,
      userProfile.adventurous || 0.5,
      userProfile.healthConscious || 0.5,
      userProfile.priceConscious || 0.5,
      userProfile.timeConstraint || 0.5,
      Math.random() * 0.1, // Factor aleatorio
    ]
  }

  /**
   * Obtiene las mejores recomendaciones basadas en puntuaciones
   */
  getTopRecommendations(scores, userProfile) {
    const recommendations = []

    // Crear array de platos con sus puntuaciones
    const dishScores = Array.from(this.dishEmbeddings.entries()).map(([id, dish], index) => ({
      ...dish,
      score: scores[index] || Math.random() * 0.5,
      reasoning: this.generateReasoning(dish, userProfile),
    }))

    // Ordenar por puntuación y tomar top 5
    const topDishes = dishScores.sort((a, b) => b.score - a.score).slice(0, 5)

    return topDishes.map((dish) => ({
      id: dish.id,
      name: dish.name,
      category: dish.category,
      price: dish.price,
      score: dish.score,
      confidence: Math.min(dish.score * 100, 95),
      reasoning: dish.reasoning,
      matchFactors: this.getMatchFactors(dish, userProfile),
    }))
  }

  /**
   * Genera explicación de por qué se recomienda un plato
   */
  generateReasoning(dish, userProfile) {
    const reasons = []

    if (userProfile.vegetarian && dish.vegetarian) {
      reasons.push("Opción vegetariana")
    }

    if (userProfile.budget && dish.price <= userProfile.budget) {
      reasons.push("Dentro de tu presupuesto")
    }

    if (userProfile.weatherTemp < 15 && dish.category === "principales") {
      reasons.push("Perfecto para el clima frío")
    }

    if (userProfile.isFirstVisit && dish.cuisine === "española") {
      reasons.push("Especialidad local recomendada")
    }

    if (reasons.length === 0) {
      reasons.push("Basado en tus preferencias")
    }

    return reasons.join(", ")
  }

  /**
   * Obtiene factores de coincidencia
   */
  getMatchFactors(dish, userProfile) {
    return {
      dietary: userProfile.vegetarian === dish.vegetarian ? 100 : 50,
      price: userProfile.budget ? Math.max(0, 100 - Math.abs(dish.price - userProfile.budget) * 2) : 75,
      cuisine: userProfile.prefersLocal && dish.cuisine === "española" ? 100 : 70,
      complexity: 80 + Math.random() * 20,
    }
  }

  /**
   * Recomendaciones básicas como fallback
   */
  getBasicRecommendations() {
    return [
      {
        id: 1,
        name: "Carpaccio de Ternera",
        category: "entrantes",
        price: 22.5,
        score: 0.9,
        confidence: 85,
        reasoning: "Especialidad de la casa muy popular",
        matchFactors: { dietary: 75, price: 80, cuisine: 90, complexity: 85 },
      },
      {
        id: 3,
        name: "Lubina a la Sal",
        category: "principales",
        price: 34.0,
        score: 0.85,
        confidence: 80,
        reasoning: "Plato estrella del chef",
        matchFactors: { dietary: 80, price: 70, cuisine: 95, complexity: 90 },
      },
    ]
  }

  /**
   * Aprende de las interacciones del usuario
   */
  async learnFromUserInteraction(userProfile, dishId, interaction) {
    // interaction: 'liked', 'disliked', 'ordered', 'skipped'
    console.log(`[v0] Aprendiendo de interacción: ${interaction} para plato ${dishId}`)

    // Actualizar datos de entrenamiento
    const userFeatures = this.createUserFeatureVector(userProfile)
    const newTrainingData = {
      userFeatures: userFeatures,
      preferredDish: dishId,
      interaction: interaction,
      timestamp: Date.now(),
    }

    this.trainingData.push(newTrainingData)

    // Re-entrenar modelo periódicamente
    if (this.trainingData.length % 10 === 0) {
      await this.trainModel()
    }
  }

  /**
   * Analiza imagen de plato usando TensorFlow.js (funcionalidad avanzada)
   */
  async analyzeImageForRecommendations(imageElement) {
    try {
      console.log("[v0] Analizando imagen para recomendaciones...")

      // Cargar modelo pre-entrenado para clasificación de imágenes
      const mobilenet = await tf.loadLayersModel(
        "https://tfhub.dev/google/tfjs-model/imagenet/mobilenet_v3_small_100_224/feature_vector/5/default/1",
        { fromTFHub: true },
      )

      // Preprocesar imagen
      const tensor = tf.browser
        .fromPixels(imageElement)
        .resizeNearestNeighbor([224, 224])
        .toFloat()
        .div(255.0)
        .expandDims()

      // Realizar predicción
      const predictions = await mobilenet.predict(tensor).data()

      // Limpiar tensores
      tensor.dispose()

      // Interpretar resultados para recomendaciones
      return this.interpretImageAnalysis(predictions)
    } catch (error) {
      console.warn("[v0] Error al analizar imagen:", error)
      return null
    }
  }

  /**
   * Interpreta análisis de imagen para generar recomendaciones
   */
  interpretImageAnalysis(predictions) {
    // Lógica simplificada para interpretar características de la imagen
    const features = Array.from(predictions).slice(0, 10)
    const avgFeature = features.reduce((a, b) => a + b, 0) / features.length

    if (avgFeature > 0.7) {
      return { suggestion: "Platos visualmente atractivos", confidence: 85 }
    } else if (avgFeature > 0.4) {
      return { suggestion: "Platos tradicionales", confidence: 70 }
    } else {
      return { suggestion: "Platos innovadores", confidence: 60 }
    }
  }

  /**
   * Obtiene estadísticas del modelo
   */
  getModelStats() {
    return {
      isLoaded: this.isModelLoaded,
      trainingDataSize: this.trainingData.length,
      dishEmbeddingsCount: this.dishEmbeddings.size,
      modelLayers: this.model ? this.model.layers.length : 0,
      backend: typeof tf !== "undefined" ? tf.getBackend() : "not available",
    }
  }
}

// Instancia global del motor de IA
const aiRecommendationEngine = new AIRecommendationEngine()

// Exportar para uso global
window.AIRecommendationEngine = AIRecommendationEngine
window.aiRecommendationEngine = aiRecommendationEngine

console.log("[v0] Motor de recomendaciones IA inicializado")
