// app/(tabs)/adventure.tsx
// MODO: HOT SPIN - 25 DESAFÍOS PICANTES CON SISTEMA DE TURNOS
import React, { useState, useEffect } from 'react'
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

export default function HotScreen() {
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
  
  // Array de 25 desafíos picantes para parejas o grupos adultos
  const [hots] = useState([
    { id: 0, text: "Lame la mejilla de la persona a tu derecha o toma 2 shop" },
    { id: 1, text: "¿Qué parte del cuerpo te parece la más sexy en alguien?" },
    { id: 2, text: "Baila sensualmente por 1 minuto o toma 3 shop" },
    { id: 3, text: "Muestra cómo besas al aire durante 30 segundos. o bebe 2 shop" },
    { id: 4, text: "Enseña el historial del último vídeo porno que viste (o la última búsqueda) o toma 4 shop" },
    { id: 5, text: "Dale un beso en la mejilla a la persona más atractiva" },
    { id: 6, text: "Cuenta lo mas vergonzoso que te a pasado haciendo el amor o toma 4 shop" },
    { id: 7, text: "Besa a la persona que elijan (¡si está de acuerdo!) en la mejilla... o en el cuello... o en otro sitio si el consentimiento es CLARO y MUTUO. o bebe 2 shop "},
    { id: 8, text: "Deja que alguien  te rose con su manos por tu cuerpo mientras tienes los ojos vendado" },
    { id: 9, text: "Siéntate en las rodillas de alguien asta tu próximo turno" },
    { id: 10, text: "Dale un (ligero) beso en el cuello a la persona que tienes enfrente o bebe 4 shop" },
    { id: 11, text: "Muerde (¡suuuavemente!) el lóbulo de la oreja de alguien o bebe 3 shop " },
    { id: 12, text: "Dale un beso en la punta de la nariz a alguien  o toma 3 shop" },
    { id: 13, text: "simula un orgasmo dramático 5 segundos o toma 3 shop" },
    { id: 14, text: "Has usado juguetes sexuales? ¿Cuál" },
    { id: 15, text: "Todos lo que se an sacado una foto hot toman 2 shop" },
    { id: 16, text: "Nalgea ala persona de tu derecha o izquierda en cualquier parte o toma 3 shop" },
    { id: 17, text: "Todos los que han besado a una persona desconocida en la disco toman 3 shop" },
    { id: 18, text: "¿Cuál es tu peor error en la cama? o toma 2 shop" },
    { id: 19, text: "¿Qué objeto doméstico usarías como juguete? o toma 2 shop " },
    { id: 20, text: "Haz una “pose de estatua” sexy durante 20s o toma 3 shop " },
    { id: 21, text: "¿Has tenido fantasía con tu profesor/a? y cual si no toma 2 shop" },
    { id: 22, text: "Elige un jugador y que el grupo elija el reto si lo cumpleto todos toman 3 shop si no lo cumple toma 4" },
    { id: 23, text: "Toma trago em una parte del cuerpo de otro que elijan si no toma 3 shop" },
    { id: 24, text: "¿Cuál es tu postura favorita y por que o toma 2 shop" }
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
      `${currentPlayer.name} - Desafío Hot ${index + 1}`, 
      item.text, 
      [
        { 
          text: '🔥 Siguiente Jugador', 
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
      <Text style={styles.title}>hot spin</Text>
      <Text style={styles.subtitle}>
        desafios picantes para subir la temperatura
      </Text>

      {/* Información de la ronda */}
      <View style={styles.roundInfo}>
        <Text style={styles.roundText}>Ronda {roundCount}</Text>
      </View>

      {/* Contenedor de la ruleta */}
      <View style={styles.wheelContainer}>
        <Wheel 
          items={hots} 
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
                <Text style={styles.currentPlayerIndicator}>🔥</Text>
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
    backgroundColor: '#fff5e6', // Fondo naranja claro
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
    color: '#b34700',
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
    color: '#b34700' // Naranja oscuro
  },
  title: {
    position: 'absolute',
    top: 80,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e67300', // Naranja oscuro
  },
  subtitle: {
    position: 'absolute',
    top: 120,
    fontSize: 16,
    color: '#ff8000', // Naranja medio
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
    color: '#b34700',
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
    color: '#b34700',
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
    backgroundColor: '#ffedd5',
    borderWidth: 2,
    borderColor: '#ff8000',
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
    color: '#b34700',
    fontWeight: 'bold',
  },
  currentPlayerIndicator: {
    fontSize: 12,
    marginLeft: 4,
  },
})