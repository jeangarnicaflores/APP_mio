// app/(tabs)/challenge.tsx
// MODO: ETÍLICO SPIN - 25 RETOS DIVERTIDOS CON SISTEMA DE TURNOS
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

export default function EtilicoScreen() {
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
  
  // Array de 25 retos divertidos para fiestas
  const [challenges] = useState([
    { id: 0, text: "Esclavo Elige a un jugador para que sea tu esclavo durante 4 rondas, cada vez que bebas el tambien bebe " },
    { id: 1, text: "Chachipun, juega cachipun con cada uno de los jugadores en cada juego si tu ganas el tendra que tomar 2 shop si pierdes tomaras 2 shop" },
    { id: 2, text: "¿Chica 3D solo 0:45 segundo" },
    { id: 3, text: "¿Yo nunca nunca lo que sea por ejemplo yo nunca nunca e robado?" },
    { id: 4, text: "¿La cultura chupistica pide lo que quiera ------- por ejemplo cosas que no puedan faltar en una fiesta ?"  },
    { id: 5, text: "Eres el Capitán Jack Sparrow y toma de la botella por 5 segundos  "  },
    { id: 6, text: "El ultimo que se fuera en uber toma 2 shop"  },
    { id: 7, text: "Todos los hombres beben 2 shop"  },
    { id: 8, text: "¿Disco pogo 0:45 para delante "  },
    { id: 9, text: "Al primero que le suene el celular toma 3 shop"  },
    { id: 10, text: "Quien esten usando ropa interior negra toman 2 shop"  },
    { id: 11, text: "Todos juegan chica 3D solo 0:45 segundos "  },
    { id: 12, text: "El que siempre propone plan y al final cancela toma 3 shop"  },
    { id: 13, text: "Lo que traen chaleca toman 2 shop"  },
    { id: 14, text: "Todas las mujeren beben 2 shop" },
    { id: 15, text: "Lo que se an sentido atraido por un familiar toman 2 shop"  },
    { id: 16, text: "¿El mas chico de edad toma 1 shop y el mas viejo toma 1 shop?" },
    { id: 17, text: "Tu mandas al poner el dedo indice en cualquier momento en la mesa, el ultimo en hacerlo toma 2 shop"  },
    { id: 18, text: "Todos toman 2 shop"  },
    { id: 19, text: "Tomas por cada vocal que tenga tu nombre "  },
    { id: 20, text: "Regalas 5 shop a la persona que quieras "  },
    { id: 21, text: "Todos beben 2 shop menos tu"  },
    { id: 22, text: "Al seco deberas tomar el vaso completo como regalo podras regalar 4 shop"  },
    { id: 23, text: "Laberinto tira un dado deberas sacar 5 o 6 para salir por cada lanzamiento es un shop"  },
    { id: 24, text: "Solos, solines, solitos, todos los solteros bebes 2 shop "  }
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
      `${currentPlayer.name} - Reto ${index + 1}`, 
      item.text, 
      [
        { 
          text: '🎉 Siguiente Jugador', 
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
      <Text style={styles.title}>etilico spin</Text>
      <Text style={styles.subtitle}>
        atrevete a completar retos divertidos
      </Text>

      {/* Información de la ronda */}
      <View style={styles.roundInfo}>
        <Text style={styles.roundText}>Ronda {roundCount}</Text>
      </View>

      {/* Contenedor de la ruleta */}
      <View style={styles.wheelContainer}>
        <Wheel 
          items={challenges} 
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
                <Text style={styles.currentPlayerIndicator}>🎉</Text>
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
    backgroundColor: '#e0f7ed', // Fondo verde claro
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
    color: '#065f46',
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
    color: '#065f46' // Verde oscuro
  },
  title: {
    position: 'absolute',
    top: 80,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#047857', // Verde oscuro
  },
  subtitle: {
    position: 'absolute',
    top: 120,
    fontSize: 16,
    color: '#059669', // Verde medio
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
    color: '#065f46',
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
    color: '#065f46',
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
    backgroundColor: '#d1fae5',
    borderWidth: 2,
    borderColor: '#059669',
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
    color: '#065f46',
    fontWeight: 'bold',
  },
  currentPlayerIndicator: {
    fontSize: 12,
    marginLeft: 4,
  },
})