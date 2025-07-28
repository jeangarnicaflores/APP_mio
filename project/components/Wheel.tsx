// components/Wheel.tsx
import React, { useRef, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native'
import Svg, { Path, Circle, Text as SvgText, G } from 'react-native-svg'

const { width: SCREEN_WIDTH } = Dimensions.get('window')
export const WHEEL_SIZE = SCREEN_WIDTH * 0.9

// Colores vibrantes y variados
const wheelColors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57', 
  '#FF9FF3', '#54A0FF', '#5F27CD', '#00D2D3', '#FF9F43',
  '#FC5C65', '#26DE81', '#2D98DA', '#A55EEA', '#FD79A8',
  '#6C5CE7', '#FDCB6E', '#E84393', '#00B894', '#0984E3',
  '#E17055', '#81ECEC', '#74B9FF', '#A29BFE', '#FD79A8'
]

// CORRECCIÓN: Cambiar id de number a string para coincidir con trivia.tsx
interface Player {
  id: string  // Cambiado de number a string
  name: string
  color: string
}

interface WheelProps<T> {
  items: T[]
  onSpin?: (item: T, index: number) => void
  currentPlayer?: Player
}

export default function Wheel<T>({ items, onSpin, currentPlayer }: WheelProps<T>) {
  const rotateAnim = useRef(new Animated.Value(0)).current
  const currentRotation = useRef(0)
  const [isSpinning, setIsSpinning] = useState(false)
  
  const radius = WHEEL_SIZE / 2
  const centerX = radius
  const centerY = radius
  
  // CORRECCIÓN CRÍTICA: Usar división exacta para evitar errores de redondeo
  const segmentAngle = 360 / items.length
  const segmentAngleRad = (2 * Math.PI) / items.length

  const spinWheel = () => {
    // CORRECCIÓN: Verificar que items no esté vacío y currentPlayer exista
    if (isSpinning || !currentPlayer || !items || items.length === 0) return
    
    setIsSpinning(true)
    
    // Elegir índice aleatorio
    const randomIndex = Math.floor(Math.random() * items.length)
    
    // CORRECCIÓN: Calcular ángulo exacto del centro del segmento ganador
    const segmentCenter = randomIndex * segmentAngle + (segmentAngle / 2)
    
    // Calcular la rotación necesaria desde la posición actual
    const currentPos = currentRotation.current % 360
    let targetAngle = 360 - segmentCenter
    
    // Asegurar que siempre giremos en la dirección correcta
    if (targetAngle - currentPos < 0) {
      targetAngle += 360
    }
    
    // Agregar vueltas completas (4-7 vueltas)
    const spins = 4 + Math.random() * 3
    const fullRotations = 360 * spins
    
    // CORRECCIÓN: Calcular desde la posición actual, no acumulativa
    const totalRotation = currentRotation.current + fullRotations + (targetAngle - currentPos)
    const duration = 4000 + Math.random() * 4000
    
    console.log(`Índice ganador: ${randomIndex}, posición actual: ${currentPos}°, objetivo: ${targetAngle}°, rotación total: ${totalRotation}°`)
    
    Animated.timing(rotateAnim, {
      toValue: totalRotation,
      duration: duration,
      useNativeDriver: true,
    }).start(() => {
      // CORRECCIÓN: Guardar la posición final exacta
      currentRotation.current = totalRotation
      setIsSpinning(false)
      onSpin?.(items[randomIndex], randomIndex)
    })
  }

  // NUEVA FUNCIÓN: Crear segmentos usando coordenadas polares exactas
  const createPreciseSegmentPath = (index: number) => {
    // Usar radianes para cálculos más precisos
    const startAngleRad = (index * segmentAngleRad) - (Math.PI / 2) // -90° para empezar arriba
    const endAngleRad = ((index + 1) * segmentAngleRad) - (Math.PI / 2)
    
    // Coordenadas exactas del arco
    const x1 = centerX + radius * Math.cos(startAngleRad)
    const y1 = centerY + radius * Math.sin(startAngleRad)
    const x2 = centerX + radius * Math.cos(endAngleRad)
    const y2 = centerY + radius * Math.sin(endAngleRad)
    
    // Usar sweep-flag = 1 para dirección positiva (horaria)
    const largeArcFlag = segmentAngle > 180 ? 1 : 0
    
    // Path optimizado para consistencia
    return `M ${centerX.toFixed(3)} ${centerY.toFixed(3)} L ${x1.toFixed(3)} ${y1.toFixed(3)} A ${radius.toFixed(3)} ${radius.toFixed(3)} 0 ${largeArcFlag} 1 ${x2.toFixed(3)} ${y2.toFixed(3)} Z`
  }

  // NUEVA FUNCIÓN: Posición exacta del texto
  const getExactTextPosition = (index: number) => {
    const centerAngleRad = (index * segmentAngleRad) + (segmentAngleRad / 2) - (Math.PI / 2)
    const textRadius = radius * 0.7
    const x = centerX + textRadius * Math.cos(centerAngleRad)
    const y = centerY + textRadius * Math.sin(centerAngleRad)
    return { x, y }
  }

  // NUEVA FUNCIÓN: Rotación del texto para legibilidad
  const getTextRotation = (index: number) => {
    const centerAngleDeg = (index * segmentAngle) + (segmentAngle / 2) - 90
    // Si el texto está en la parte inferior, rotarlo 180° para que sea legible
    return centerAngleDeg > 90 && centerAngleDeg < 270 ? centerAngleDeg + 180 : centerAngleDeg
  }

  // RENDERIZADO MEJORADO: Usar un enfoque más preciso con símbolos misteriosos
  const renderPreciseSegments = () => {
    // CORRECCIÓN: Verificar que items existe y no está vacío
    if (!items || items.length === 0) {
      return null
    }

    return items.map((_, index) => {
      const color = wheelColors[index % wheelColors.length]
      const path = createPreciseSegmentPath(index)
      const textPos = getExactTextPosition(index)
      const textRotation = getTextRotation(index)
      
      return (
        <G key={index}>
          {/* Segmento con path preciso */}
          <Path
            d={path}
            fill={color}
            stroke="#FFFFFF"
            strokeWidth={2}
          />
          {/* Símbolo de pregunta misterioso */}
          <SvgText
            x={textPos.x.toFixed(3)}
            y={textPos.y.toFixed(3)}
            fontSize="20"
            fontWeight="bold"
            fill="#FFFFFF"
            textAnchor="middle"
            alignmentBaseline="central"
            stroke="#000000"
            strokeWidth={0.8}
            transform={`rotate(${textRotation.toFixed(1)}, ${textPos.x.toFixed(3)}, ${textPos.y.toFixed(3)})`}
          >
            ?
          </SvgText>
        </G>
      )
    })
  }

  // CORRECCIÓN: Si no hay items, mostrar un mensaje o ruleta vacía
  if (!items || items.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hay preguntas disponibles</Text>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {/* Flecha indicadora */}
      <View style={styles.pointer} />

      {/* Ruleta con renderizado preciso */}
      <Animated.View
        style={[
          styles.wheel,
          {
            transform: [
              {
                rotate: rotateAnim.interpolate({
                  inputRange: [0, 360],
                  outputRange: ['0deg', '360deg'],
                }),
              },
            ],
          },
        ]}
      >
        <Svg width={WHEEL_SIZE} height={WHEEL_SIZE}>
          {/* Fondo circular para consistencia */}
          <Circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="#F0F0F0"
            stroke="#C0C0C0"
            strokeWidth={2}
          />
          {/* Segmentos precisos */}
          {renderPreciseSegments()}
        </Svg>
      </Animated.View>

      {/* Botón central con información del jugador */}
      <TouchableOpacity 
        style={[
          styles.button, 
          isSpinning && styles.buttonDisabled,
          currentPlayer && { backgroundColor: currentPlayer.color }
        ]} 
        onPress={spinWheel}
        disabled={isSpinning || !currentPlayer}
      >
        <Text style={styles.buttonText}>
          {isSpinning ? 'GIRANDO...' : 'GIRAR'}
        </Text>
        {currentPlayer && !isSpinning && (
          <Text style={styles.playerButtonText}>
            {currentPlayer.name}
          </Text>
        )}
      </TouchableOpacity>

      {/* Información adicional del jugador debajo de la ruleta */}
      {currentPlayer && (
        <View style={styles.playerInfoBottom}>
          <Text style={[styles.playerNameBottom, { color: currentPlayer.color }]}>
            Turno de {currentPlayer.name}
          </Text>
          <View style={styles.instructionContainer}>
            <Text style={styles.instructionText}>
              Presiona el botón para girar la ruleta
            </Text>
          </View>
        </View>
      )}
    </View>
  )
}

const POINTER_SIZE = 24

const styles = StyleSheet.create({
  container: {
    width: WHEEL_SIZE,
    height: WHEEL_SIZE + 80, // Espacio adicional para información del jugador
    flex: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  wheel: {
    width: WHEEL_SIZE,
    height: WHEEL_SIZE,
    borderRadius: WHEEL_SIZE / 2,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    borderWidth: 6,
    borderColor: '#C0C0C0',
  },
  button: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    top: WHEEL_SIZE / 2 - 45,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  playerButtonText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 2,
    opacity: 0.9,
  },
  pointer: {
    position: 'absolute',
    top: -POINTER_SIZE / 2,
    width: 0,
    height: 0,
    borderLeftWidth: POINTER_SIZE / 2,
    borderRightWidth: POINTER_SIZE / 2,
    borderBottomWidth: POINTER_SIZE,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#FF4757',
    left: WHEEL_SIZE / 2 - POINTER_SIZE / 2,
    zIndex: 10,
    elevation: 5,
  },
  playerInfoBottom: {
    position: 'absolute',
    bottom: 0,
    alignItems: 'center',
    width: '100%',
  },
  playerNameBottom: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
  instructionContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    elevation: 2,
  },
  instructionText: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  // NUEVOS ESTILOS para el caso de items vacíos
  emptyContainer: {
    width: WHEEL_SIZE,
    height: WHEEL_SIZE,
    borderRadius: WHEEL_SIZE / 2,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    borderWidth: 6,
    borderColor: '#C0C0C0',
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    fontWeight: '600',
  },
})