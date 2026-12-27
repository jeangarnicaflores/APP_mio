export type GameModeId = 'trivia' | 'challenge' | 'adventure';

type Gradient = readonly [string, string];

export interface GameTheme {
  background: Gradient;
  button: Gradient;
  accent: string;
  /** 5 colores: como hay 25 casillas, nunca quedan dos iguales juntas */
  wheel: readonly string[];
}

export interface GameMode {
  id: GameModeId;
  title: string;
  subtitle: string;
  tagline: string;
  itemLabel: string;
  emoji: string;
  theme: GameTheme;
  items: string[];
}

export const gameModes: Record<GameModeId, GameMode> = {
  trivia: {
    id: 'trivia',
    title: 'Clásico Spin',
    subtitle: 'Gira la ruleta y cumple lo que te toque',
    tagline: 'Preguntas y votaciones',
    itemLabel: 'Pregunta',
    emoji: '✨',
    theme: {
      background: ['#4F46E5', '#1E1B4B'],
      button: ['#8B5CF6', '#4F46E5'],
      accent: '#4F46E5',
      wheel: ['#6366F1', '#EC4899', '#06B6D4', '#F59E0B', '#8B5CF6'],
    },
    items: [
      'Nombra 5 artistas urbanos chilenos en 10 segundos o toma 2 shops',
      'Nombra 5 novelas chilenas en 15 segundos. Si lo cumples, regala 2 shops; si no, toma 2 shops',
      'El último en sacarse los dos zapatos toma 2 shops',
      'El último que lleve su dedo índice izquierdo al oído derecho toma 2 shops',
      'Baila axé bahía por 15 segundos o toma 2 shops',
      'La cultura chupística pide lo que quieras. Por ejemplo: cosas que no pueden faltar en una fiesta',
      'Bebe un trago sin usar las manos',
      'Deja que la persona a tu derecha te dibuje algo en la cara con un marcador lavable o toma 2 shops',
      '¿Has besado a alguien del mismo sexo? ¿Cómo te sentiste?',
      '¿Cuál es tu recuerdo más embarazoso en una fiesta?',
      'Deja que te venden los ojos y adivina quién del grupo te da un beso en la mejilla o toma 2 shops. Si adivinas, regala 3',
      'Cuenta tu fetiche más extraño con lujo de detalles o toma 1 shop',
      'Susurra una fantasía tuya al oído de alguien o toma 2 shops',
      'Imita la quinta historia de tu IG y súbela, o toma 2 shops',
      'Lanza un dado: si es par, tomas 1 shop; si es impar, todos los demás toman 1 shop',
      'Yo nunca nunca: di lo que sea. Por ejemplo: "yo nunca nunca he robado"',
      '¿Cuál es tu página porno favorita? Responde o toma 1 shop',
      'El más bajo de estatura toma 1 shop y el más alto regala 1 shop',
      '¿Prefieres llegar una hora antes o una hora tarde?',
      '¿Quién tiene más probabilidad de tener un embarazo no deseado?',
      'Disco pogo desde el 0:45 en adelante',
      'El último en ponerse de pie toma 2 shops o hace un reto elegido por la persona a su derecha',
      'A votar: ¿perros o gatos? La minoría toma 1 shop',
      'Chica 3D, solo 20 segundos',
      'Cada participante dice lo más funable que se le ocurra',
    ],
  },
  challenge: {
    id: 'challenge',
    title: 'Etílico Spin',
    subtitle: 'Atrévete a completar los retos',
    tagline: 'Tragos para todo el grupo',
    itemLabel: 'Reto',
    emoji: '🍻',
    theme: {
      background: ['#059669', '#022C22'],
      button: ['#10B981', '#047857'],
      accent: '#047857',
      wheel: ['#10B981', '#F59E0B', '#0EA5E9', '#84CC16', '#0F766E'],
    },
    items: [
      'Esclavo: elige a un jugador para que sea tu esclavo durante 4 rondas. Cada vez que bebas, él también bebe',
      'Cachipún: juega contra cada uno de los jugadores. En cada juego, el que pierde toma 2 shops',
      'Chica 3D, solo 45 segundos',
      'Yo nunca nunca: di lo que sea. Por ejemplo: "yo nunca nunca he robado"',
      'La cultura chupística pide lo que quieras. Por ejemplo: cosas que no pueden faltar en una fiesta',
      'Eres el Capitán Jack Sparrow: toma de la botella por 5 segundos',
      'El último que se fue en Uber toma 2 shops',
      'Todos los hombres beben 2 shops',
      'Disco pogo desde el 0:45 en adelante',
      'Al primero que le suene el celular toma 3 shops',
      'Quienes estén usando ropa interior negra toman 2 shops',
      'Todos juegan Chica 3D, solo 45 segundos',
      'El que siempre propone planes y al final cancela toma 3 shops',
      'Los que traen chaleca toman 2 shops',
      'Todas las mujeres beben 2 shops',
      'Los que se han sentido atraídos por un familiar toman 2 shops',
      'El más joven y el más viejo toman 1 shop cada uno',
      'Tú mandas: pon el dedo índice en la mesa en cualquier momento. El último en hacerlo toma 2 shops',
      'Todos toman 2 shops',
      'Toma 1 shop por cada vocal que tenga tu nombre',
      'Regala 5 shops a la persona que quieras',
      'Todos beben 2 shops menos tú',
      'Al seco: toma el vaso completo y, como premio, regala 4 shops',
      'Laberinto: lanza un dado hasta sacar 5 o 6 para salir. Cada lanzamiento es 1 shop',
      'Solos, solines, solitos: todos los solteros beben 2 shops',
    ],
  },
  adventure: {
    id: 'adventure',
    title: 'Hot Spin',
    subtitle: 'Desafíos picantes para subir la temperatura',
    tagline: 'Desafíos atrevidos',
    itemLabel: 'Desafío Hot',
    emoji: '🔥',
    theme: {
      background: ['#DC2626', '#450A0A'],
      button: ['#F97316', '#DC2626'],
      accent: '#DC2626',
      wheel: ['#EF4444', '#F97316', '#DB2777', '#FBBF24', '#9F1239'],
    },
    items: [
      'Lame la mejilla de la persona a tu derecha o toma 2 shops',
      '¿Qué parte del cuerpo te parece la más sexy en alguien?',
      'Baila sensualmente por 1 minuto o toma 3 shops',
      'Muestra cómo besas, al aire, durante 30 segundos o bebe 2 shops',
      'Muestra el historial del último video porno que viste (o la última búsqueda) o toma 4 shops',
      'Dale un beso en la mejilla a la persona más atractiva',
      'Cuenta lo más vergonzoso que te ha pasado haciendo el amor o toma 4 shops',
      'Besa a la persona que elijan (¡si está de acuerdo!) en la mejilla... o en el cuello... o en otro sitio si el consentimiento es CLARO y MUTUO. O bebe 2 shops',
      'Deja que alguien te roce el cuerpo con sus manos mientras tienes los ojos vendados',
      'Siéntate en las rodillas de alguien hasta tu próximo turno',
      'Dale un (ligero) beso en el cuello a la persona que tienes enfrente o bebe 4 shops',
      'Muerde (¡suuuavemente!) el lóbulo de la oreja de alguien o bebe 3 shops',
      'Dale un beso en la punta de la nariz a alguien o toma 3 shops',
      'Simula un orgasmo dramático por 5 segundos o toma 3 shops',
      '¿Has usado juguetes sexuales? ¿Cuál?',
      'Todos los que se han sacado una foto hot toman 2 shops',
      'Dale una nalgada a la persona de tu derecha o izquierda o toma 3 shops',
      'Todos los que han besado a una persona desconocida en la disco toman 3 shops',
      '¿Cuál es tu peor error en la cama? Responde o toma 2 shops',
      '¿Qué objeto doméstico usarías como juguete? Responde o toma 2 shops',
      'Haz una "pose de estatua" sexy durante 20 segundos o toma 3 shops',
      '¿Has tenido fantasías con algún profesor o profesora? ¿Cuál? Responde o toma 2 shops',
      'Elige a un jugador y que el grupo elija el reto. Si lo cumple, todos toman 3 shops; si no, toma 4',
      'Toma un trago en una parte del cuerpo de otra persona, a elección del grupo, o toma 3 shops',
      '¿Cuál es tu postura favorita y por qué? Responde o toma 2 shops',
    ],
  },
};
