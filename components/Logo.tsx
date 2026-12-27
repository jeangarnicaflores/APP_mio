import { Image, useWindowDimensions, View } from 'react-native';

/** Recorta los márgenes vacíos de la imagen del logo. */
export default function Logo() {
  const { height } = useWindowDimensions();
  // El logo ocupa aprox. x 573-1440, y 180-880 de una imagen de 1920x1080
  const scale = Math.min(210, height * 0.25) / 700;

  return (
    <View
      style={{
        width: 867 * scale,
        height: 700 * scale,
        overflow: 'hidden',
        alignSelf: 'center',
      }}>
      <Image
        source={require('@/assets/images/1.png')}
        style={{
          position: 'absolute',
          width: 1920 * scale,
          height: 1080 * scale,
          left: -573 * scale,
          top: -180 * scale,
        }}
        resizeMode="cover"
        accessibilityLabel="Bebetón"
      />
    </View>
  );
}
