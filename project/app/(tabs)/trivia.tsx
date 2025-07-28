// app/(tabs)/trivia.tsx
// MODO: CLÁSICO SPIN - 25 PREGUNTAS CON SISTEMA DE TURNOS
import React, { useState, useEffect, useRef } from 'react'
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useFocusEffect } from '@react-navigation/native'
import Wheel from '../../components/Wheel'

// Colores para asignar a los jugadores
const playerColors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57', 
  '#FF9FF3', '#54A0FF', '#5F27CD', '#00D2D3', '#FF9F43',
  '#FC5C65', '#26DE81', '#2D98DA', '#A55EEA', '#FD79A8'
]

interface Player {
  id: string
  name: string
  color: string
}

// Declaración de tipos para el objeto global
declare global {
  var gamePlayers: Array<{id: string, name: string}> | undefined
  var currentPlayerIndex: number | undefined
}

export default function TriviaScreen() {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  
  // Estados para los jugadores y turnos
  const [players, setPlayers] = useState<Player[]>([])
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0)
  const [roundCount, setRoundCount] = useState(1)
  
  // Función para cargar y actualizar jugadores
  const loadPlayers = () => {
    const gamePlayers = (global as any).gamePlayers || []
    const currentIndex = (global as any).currentPlayerIndex || 0
    
    console.log('Cargando/actualizando jugadores:', gamePlayers) // Debug
    
    if (gamePlayers.length === 0) {
      // Si no hay jugadores registrados, redirigir al inicio
      Alert.alert(
        'Error',
        'No hay jugadores registrados. Regresando al inicio.',
        [{ text: 'OK', onPress: () => router.replace('/') }]
      )
      return
    }
    
    // Convertir jugadores y asignar colores
    const playersWithColors = gamePlayers.map((player: {id: string, name: string}, index: number) => ({
      id: player.id,
      name: player.name,
      color: playerColors[index % playerColors.length]
    }))
    
    setPlayers(playersWithColors)
    
    // Validar que el índice actual no exceda el número de jugadores
    const validIndex = Math.min(currentIndex, playersWithColors.length - 1)
    setCurrentPlayerIndex(validIndex)
    
    // Actualizar el índice global si fue necesario corregirlo
    if (validIndex !== currentIndex) {
      (global as any).currentPlayerIndex = validIndex
    }
  }
  
  // Cargar jugadores al montar el componente
  useEffect(() => {
    loadPlayers()
  }, [])
  
  // Recargar jugadores cada vez que la pantalla gane foco
  useFocusEffect(
    React.useCallback(() => {
      loadPlayers()
    }, [])
  )

  // Array de 25 preguntas de cultura general
  const [questions] = useState([
    { id: 0, text: "¿Nombra 5 artista urbano chileno en 10 segundos o si no tomas 2 shop?" },
    { id: 1, text: "¿Nombra 5 Novelas chilenas si no toma 2 shop en 15 segundo, si lo cumple regala 2 shop?" },
    { id: 2, text: "¿El ultimo en sacarse los dos zapatos toma 2 shop" },
    { id: 3, text: "¿el ultimo que lleve su dedo indice izquierdo al oido derecho toma 2 shop?" },
    { id: 4, text: "¿baila por 15 segundo axe bahia o toma 2 shop" },
    { id: 5, text: "¿La cultura chupistica pide lo que quiera ------- por ejemplo cosas que no puedan faltar en una fiesta ?" },
    { id: 6, text: "¿Bebe un trago sin usar las manos." },
    { id: 7, text: "¿Deja que la persona a tu derecha te dibuje algo en la cara con un marcador lavable o toma 2 shop" },
    { id: 8, text: "¿Has besado a alguien del mismo sexo? ¿Cómo te sentiste?" },
    { id: 9, text: "¿Cuál es tu recuerdo más embarazoso en una fiesta?" },
    { id: 10, text: "¿Deja que te amarren los ojos y adivina quién del grupo te da un beso en la mejilla o toma 2 shop si lo haces y adivina regala 3?" },
    { id: 11, text: "¿Cuenta tu fetiche más extraño con lujo de detalles o toma 1 shop?" },
    { id: 12, text: "¿Susurra una fantasía tuya al oído de alguien o toma 2 shop?" },
    { id: 13, text: "¿Imita la quinta(5) historia de tu ig y subela, si no toma 2 shop" },
    { id: 14, text: "¿Lanza un dado si es par tomas un shop, si es impar todos lo demas toman un shop´?" },
    { id: 15, text: "¿Yo nunca nunca lo que sea por ejemplo yo nunca nunca e robado?" },
    { id: 16, text: "¿Cual es tu pagina porno favorita o toma 1 shop" },
    { id: 17, text: "¿El mas chico de estatura toma un shop y el mas alto regala 1 shop?" },
    { id: 18, text: "¿Prefieres llegar una hora antes o una hora tarde ?" },
    { id: 19, text: "¿Quien tiene mas probabilidad de tener un embarazo no deseado?" },
    { id: 20, text: "¿Disco pogo 0:45 para delante " },
    { id: 21, text: "¿El ultimo en ponerse en pie toma 2 shop o hace un reto elegido por la persoan a su derecha?" },
    { id: 22, text: "¿A votar perros o gatos la minoria toma 1 shop ?" },
    { id: 23, text: "¿Chica 3D solo 0:20 segundo" },
    { id: 24, text: "¿Cada participante dira lo mas funable que se le ocurra ?" }
  ])

  // Función para avanzar al siguiente jugador
  const nextPlayer = () => {
    const nextIndex = (currentPlayerIndex + 1) % players.length
    setCurrentPlayerIndex(nextIndex)
    
    // Actualizar el índice global
    ;(global as any).currentPlayerIndex = nextIndex
    
    // Si completamos una ronda (volvemos al primer jugador)
    if (nextIndex === 0) {
      setRoundCount(prev => prev + 1)
    }
  }

  // Función que se ejecuta cuando termina el spin
  const handleSpin = (item: { id: number; text: string }, index: number) => {
    if (players.length === 0) return
    
    const currentPlayer = players[currentPlayerIndex]
    
    Alert.alert(
      `${currentPlayer.name} - Pregunta ${index + 1}`, 
      item.text, 
      [
        { 
          text: 'Siguiente Jugador', 
          onPress: () => nextPlayer()
        }
      ]
    )
  }

  // Función para regresar al menú
  const goBack = () => {
    router.back()
  }

  // Si no hay jugadores, mostrar loading
  if (players.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { paddingBottom: insets.bottom }]}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Cargando jugadores...</Text>
        </View>
      </SafeAreaView>
    )
  }

  // Obtener el jugador actual
  const currentPlayer = players[currentPlayerIndex]

  return (
    <SafeAreaView style={[styles.container, { paddingBottom: insets.bottom }]}>
      {/* Botón para regresar */}
      <TouchableOpacity style={styles.backButton} onPress={goBack}>
        <Text style={styles.backText}>{'←'}</Text>
      </TouchableOpacity>

      {/* Título y subtítulo */}
      <Text style={styles.title}>clásico spin</Text>
      <Text style={styles.subtitle}>
        gira la ruleta y selecciona una pregunta
      </Text>

      {/* Información de la ronda */}
      <View style={styles.roundInfo}>
        <Text style={styles.roundText}>Ronda {roundCount}</Text>
      </View>

      {/* Contenedor de la ruleta */}
      <View style={styles.wheelContainer}>
        <Wheel 
          items={questions} 
          onSpin={handleSpin}
          currentPlayer={currentPlayer}
        />
      </View>

      {/* Información adicional de todos los jugadores */}
      <View style={styles.playersListContainer}>
        <Text style={styles.playersListTitle}>Orden de turnos:</Text>
        <View style={styles.playersList}>
          {players.map((player, index) => (
            <View 
              key={player.id} 
              style={[
                styles.playerItem,
                index === currentPlayerIndex && styles.currentPlayerItem
              ]}
            >
              <View style={[styles.playerColorDot, { backgroundColor: player.color }]} />
              <Text style={[
                styles.playerItemText,
                index === currentPlayerIndex && styles.currentPlayerItemText
              ]}>
                {index + 1}. {player.name}
              </Text>
              {index === currentPlayerIndex && (
                <Text style={styles.currentPlayerIndicator}>👈</Text>
              )}
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e5f1ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#3b5998',
    fontWeight: '600',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 40,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  backText: { 
    fontSize: 24, 
    color: '#374151' 
  },
  title: {
    position: 'absolute',
    top: 80,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  subtitle: {
    position: 'absolute',
    top: 120,
    fontSize: 16,
    color: '#3b5998',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  roundInfo: {
    position: 'absolute',
    top: 160,
    alignItems: 'center',
    zIndex: 10,
  },
  roundText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
  },
  wheelContainer: {
    marginTop: 80,
  },
  playersListContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    padding: 16,
    maxHeight: 120,
  },
  playersListTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
    textAlign: 'center',
  },
  playersList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  playerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 4,
  },
  currentPlayerItem: {
    backgroundColor: '#dbeafe',
    borderWidth: 2,
    borderColor: '#3b82f6',
  },
  playerColorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  playerItemText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  currentPlayerItemText: {
    color: '#1e40af',
    fontWeight: 'bold',
  },
  currentPlayerIndicator: {
    fontSize: 12,
    marginLeft: 4,
  },
})