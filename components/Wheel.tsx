import { useRef, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, G, Path, Text as SvgText } from 'react-native-svg';

// Si cambias estos valores, vuelve a generar el sonido con scripts/generate-sounds.js
const SPIN_MS = 5000;
const TURNS = 6;

const RIM = 18;
const BULBS = 24;
const POINTER_WIDTH = 36;
const POINTER_HEIGHT = 48;

interface WheelProps {
  itemCount: number;
  size: number;
  colors: readonly string[];
  accent: string;
  disabled?: boolean;
  onStart?: () => void;
  onSpin: (index: number) => void;
}

/** Punto a `radius` del centro; 0° es arriba y crece en sentido horario. */
function pointAt(center: number, radius: number, degrees: number) {
  const rad = ((degrees - 90) * Math.PI) / 180;
  return { x: center + radius * Math.cos(rad), y: center + radius * Math.sin(rad) };
}

export default function Wheel({
  itemCount,
  size,
  colors,
  accent,
  disabled = false,
  onStart,
  onSpin,
}: WheelProps) {
  const rotation = useRef(new Animated.Value(0)).current;
  const currentRotation = useRef(0);
  const [isSpinning, setIsSpinning] = useState(false);

  const segmentAngle = 360 / itemCount;
  const discSize = size - RIM * 2;
  const radius = discSize / 2;
  const hubSize = Math.round(size * 0.29);
  const fontSize = Math.round(radius * 0.13);

  const spin = () => {
    if (isSpinning || disabled) return;
    setIsSpinning(true);
    onStart?.();

    const winner = Math.floor(Math.random() * itemCount);
    // Ángulo que deja el centro de la casilla ganadora bajo la flecha
    const target = 360 - (winner + 0.5) * segmentAngle;
    const offset = (target - (currentRotation.current % 360) + 360) % 360;
    // Las vueltas deben ser enteras para no desplazar la casilla ganadora
    const toValue = currentRotation.current + TURNS * 360 + offset;

    Animated.timing(rotation, {
      toValue,
      duration: SPIN_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== 'web',
    }).start(({ finished }) => {
      if (!finished) return;
      currentRotation.current = toValue;
      setIsSpinning(false);
      onSpin(winner);
    });
  };

  const rotate = rotation.interpolate({ inputRange: [0, 360], outputRange: ['0deg', '360deg'] });

  return (
    <View style={{ width: size, height: size }}>
      {/* Marco fijo con luces */}
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill="#FFFFFF" fillOpacity={0.25} />
        <Circle cx={size / 2} cy={size / 2} r={size / 2 - 3} fill="#1E1033" />
        {Array.from({ length: BULBS }, (_, i) => {
          const { x, y } = pointAt(size / 2, size / 2 - RIM / 2 - 1, (i * 360) / BULBS);
          return <Circle key={i} cx={x} cy={y} r={3.5} fill={i % 2 ? '#FFFFFF' : '#FDE047'} />;
        })}
      </Svg>

      {/* Disco giratorio */}
      <Animated.View
        testID="wheel-disc"
        renderToHardwareTextureAndroid
        style={[styles.disc, { width: discSize, height: discSize, transform: [{ rotate }] }]}>
        <Svg width={discSize} height={discSize}>
          {Array.from({ length: itemCount }, (_, i) => {
            const start = pointAt(radius, radius, i * segmentAngle);
            const end = pointAt(radius, radius, (i + 1) * segmentAngle);
            const text = {
              x: radius,
              y: radius * 0.27 + fontSize * 0.35,
              fontSize,
              fontWeight: 'bold' as const,
              fontFamily: Platform.OS === 'ios' ? undefined : 'sans-serif',
              textAnchor: 'middle' as const,
            };
            return (
              <G key={i}>
                <Path
                  d={`M ${radius} ${radius} L ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y} Z`}
                  fill={colors[i % colors.length]}
                  stroke="#FFFFFF"
                  strokeWidth={1.5}
                />
                <G transform={`rotate(${(i + 0.5) * segmentAngle}, ${radius}, ${radius})`}>
                  <SvgText {...text} fill="none" stroke="#1E1033" strokeWidth={3} strokeOpacity={0.6}>
                    {i + 1}
                  </SvgText>
                  <SvgText {...text} fill="#FFFFFF">
                    {i + 1}
                  </SvgText>
                </G>
              </G>
            );
          })}
        </Svg>
      </Animated.View>

      {/* Flecha */}
      <View pointerEvents="none" style={[styles.pointer, { left: (size - POINTER_WIDTH) / 2 }]}>
        <Svg width={POINTER_WIDTH} height={POINTER_HEIGHT} viewBox="0 0 36 48">
          <Path
            d="M18 46 C15 36 3 29 3 17 A15 15 0 0 1 33 17 C33 29 21 36 18 46 Z"
            fill="#FF2E63"
            stroke="#FFFFFF"
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <Circle cx={18} cy={17} r={6} fill="#FFFFFF" />
        </Svg>
      </View>

      <TouchableOpacity
        style={[
          styles.hub,
          {
            width: hubSize,
            height: hubSize,
            borderRadius: hubSize / 2,
            top: (size - hubSize) / 2,
            left: (size - hubSize) / 2,
            backgroundColor: accent,
          },
        ]}
        activeOpacity={0.85}
        onPress={spin}
        disabled={isSpinning || disabled}
        accessibilityRole="button"
        accessibilityLabel="Girar la ruleta">
        <Text style={[styles.hubText, { fontSize: hubSize * 0.21 }]}>
          {isSpinning ? '• • •' : 'GIRAR'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  disc: { position: 'absolute', top: RIM, left: RIM },
  pointer: { position: 'absolute', top: -14, elevation: 12, zIndex: 2 },
  hub: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: '#FFFFFF',
    elevation: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  hubText: { color: '#FFFFFF', fontWeight: '900', letterSpacing: 1 },
});
