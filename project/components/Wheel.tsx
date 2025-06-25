import { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Alert } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';
import { RotateCcw, User, ArrowRight } from 'lucide-react-native';
import { GameItem } from '@/data/gameData';

interface WheelProps {
  items: GameItem[];
  onItemSelected: (item: GameItem) => void;
  colors: string[];
}

const { width } = Dimensions.get('window');
const WHEEL_SIZE = Math.min(width - 40, 300);

export default function Wheel({ items, onItemSelected, colors }: WheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedItem, setSelectedItem] = useState<GameItem | null>(null);
  const rotation = useSharedValue(0);

  const players = global.gamePlayers || [];
  const currentPlayerIndex = global.currentPlayerIndex || 0;
  const currentPlayer = players[currentPlayerIndex];

  const nextTurn = () => {
    if (players.length > 1) {
      global.currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
    }
  };

  const spin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setSelectedItem(null);

    // Generar rotación aleatoria (mínimo 5 vueltas completas + rotación aleatoria)
    const randomRotation = Math.random() * 360;
    const fullRotations = 5 * 360;
    const totalRotation = fullRotations + randomRotation;

    // Calcular qué item será seleccionado
    const finalAngle = (rotation.value + totalRotation) % 360;
    const segmentAngle = 360 / items.length;
    const selectedIndex = Math.floor((360 - finalAngle) / segmentAngle) % items.length;
    const selected = items[selectedIndex];

    rotation.value = withSequence(
      withTiming(rotation.value + totalRotation, {
        duration: 3000,
      }),
      withTiming(rotation.value + totalRotation, {
        duration: 0,
      })
    );

    // Callback cuando termine la animación
    setTimeout(() => {
      runOnJS(setIsSpinning)(false);
      runOnJS(setSelectedItem)(selected);
      runOnJS(onItemSelected)(selected);
      runOnJS(nextTurn)();
    }, 3000);
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }],
    };
  });

  const renderWheelSegments = () => {
    const segmentAngle = 360 / items.length;
    
    return items.map((item, index) => {
      const startAngle = index * segmentAngle;
      const color = colors[index % colors.length];
      
      return (
        <View
          key={item.id}
          style={[
            styles.segment,
            {
              transform: [{ rotate: `${startAngle}deg` }],
              backgroundColor: color,
            },
          ]}>
          <Text style={styles.segmentText}>{index + 1}</Text>
        </View>
      );
    });
  };

  return (
    <View style={styles.container}>
      {/* Current Player Display */}
      {currentPlayer && (
        <View style={styles.currentPlayerDisplay}>
          <View style={styles.playerCard}>
            <View style={styles.playerIcon}>
              <User size={20} color="#EC4899" />
            </View>
            <View style={styles.playerInfo}>
              <Text style={styles.playerLabel}>Turno de:</Text>
              <Text style={styles.playerName}>{currentPlayer.name}</Text>
            </View>
          </View>
          {players.length > 1 && (
            <View style={styles.nextPlayerPreview}>
              <ArrowRight size={14} color="#6B7280" />
              <Text style={styles.nextPlayerText}>
                Siguiente: {players[(currentPlayerIndex + 1) % players.length].name}
              </Text>
            </View>
          )}
        </View>
      )}

      <View style={styles.wheelContainer}>
        {/* Indicador */}
        <View style={styles.pointer} />
        
        {/* Ruleta */}
        <Animated.View style={[styles.wheel, animatedStyle]}>
          {renderWheelSegments()}
        </Animated.View>

        {/* Centro de la ruleta */}
        <View style={styles.center}>
          <TouchableOpacity
            style={[styles.spinButton, isSpinning && styles.spinButtonDisabled]}
            onPress={spin}
            disabled={isSpinning}>
            <RotateCcw 
              size={24} 
              color={isSpinning ? '#9CA3AF' : '#FFFFFF'} 
            />
            <Text style={[styles.spinButtonText, isSpinning && styles.spinButtonTextDisabled]}>
              {isSpinning ? 'Girando...' : 'GIRAR'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {selectedItem && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>¡Resultado!</Text>
          <View style={styles.resultCard}>
            <Text style={styles.resultNumber}>#{selectedItem.id}</Text>
            <Text style={styles.resultContent}>{selectedItem.content}</Text>
            {currentPlayer && (
              <View style={styles.resultPlayerInfo}>
                <Text style={styles.resultPlayerLabel}>Jugador:</Text>
                <Text style={styles.resultPlayerName}>{currentPlayer.name}</Text>
              </View>
            )}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  currentPlayerDisplay: {
    width: '100%',
    marginBottom: 20,
    alignItems: 'center',
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 8,
  },
  playerIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FCE7F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  playerInfo: {
    alignItems: 'center',
  },
  playerLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  playerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  nextPlayerPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  nextPlayerText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  wheelContainer: {
    position: 'relative',
    width: WHEEL_SIZE,
    height: WHEEL_SIZE,
    marginBottom: 30,
  },
  wheel: {
    width: WHEEL_SIZE,
    height: WHEEL_SIZE,
    borderRadius: WHEEL_SIZE / 2,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  segment: {
    position: 'absolute',
    width: WHEEL_SIZE / 2,
    height: WHEEL_SIZE / 2,
    top: WHEEL_SIZE / 2,
    left: WHEEL_SIZE / 2,
    transformOrigin: '0 0',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 10,
  },
  segmentText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  pointer: {
    position: 'absolute',
    top: -10,
    left: WHEEL_SIZE / 2 - 10,
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 20,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#EF4444',
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  center: {
    position: 'absolute',
    top: WHEEL_SIZE / 2 - 40,
    left: WHEEL_SIZE / 2 - 40,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  spinButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#EC4899',
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinButtonDisabled: {
    backgroundColor: '#E5E7EB',
  },
  spinButtonText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 2,
  },
  spinButtonTextDisabled: {
    color: '#9CA3AF',
  },
  resultContainer: {
    width: '100%',
    alignItems: 'center',
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  resultNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#EC4899',
    marginBottom: 12,
  },
  resultContent: {
    fontSize: 18,
    color: '#1F2937',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 16,
  },
  resultPlayerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  resultPlayerLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginRight: 8,
  },
  resultPlayerName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
  },
});