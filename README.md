<p align="center">
  <img src="assets/images/1.png" alt="Bebetón" width="600">
</p>

# Bebetón

Juego de ruleta para carretes. Registras a los jugadores, eligen un modo y la ruleta decide el reto de cada turno.

> Para mayores de 18 años. Si tomas, no manejes.

## Modos

| Modo | De qué trata |
| --- | --- |
| Clásico Spin | Preguntas, votaciones y retos rápidos |
| Etílico Spin | Retos y tragos para todo el grupo |
| Hot Spin | Preguntas y desafíos atrevidos |

Cada modo trae 25 retos.

## Características

- De 1 a 15 jugadores
- Turnos automáticos y contador de rondas
- Ruleta animada dibujada con SVG
- Se pueden agregar o quitar jugadores durante la partida

## Tecnologías

- React Native 0.88 y Expo 58
- TypeScript
- Expo Router
- React Native SVG
- GitHub Actions y EAS Build para Android

## Cómo ejecutarlo

    git clone https://github.com/jeangarnicaflores/bebeton.git
    cd bebeton
    npm install
    npx expo start

## Estructura

    bebeton/
      app/          Pantallas y navegación
      components/   Ruleta, tarjeta de resultado y piezas de pantalla
      constants/    Colores de marca
      context/      Jugadores, turnos y rondas
      data/         Modos y retos
      hooks/        Utilidades de React
      assets/       Imágenes y sonidos
      scripts/      Generador de sonidos

## Autor

IG: mayisus6

Jean Carlos Garnica Flores · [@jeangarnicaflores](https://github.com/jeangarnicaflores)
