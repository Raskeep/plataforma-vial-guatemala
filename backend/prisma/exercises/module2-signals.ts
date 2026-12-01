import type { SeedExercise } from '../seed-types.js';

export const MODULE_2_EXERCISES: SeedExercise[] = [
  // --- Existentes (conservando slugs) ---
  {
    slug: 'm2-ex1-jerarquia-agente',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '56',
    type: 'SCENARIO',
    questionText:
      'Si llegas a un cruce donde el semáforo está en verde, pero un agente de la PMT te hace señal de parar, ¿qué debes hacer?',
    questionVariants: [
      'En una esquina con semáforo en rojo, un agente de tránsito te hace señas con la mano para que avances. ¿A quién debes obedecer?',
      'Cuando las indicaciones de un agente de tránsito contradicen la luz del semáforo, ¿cuál es la acción correcta?',
    ],
    options: [
      { id: 'a', text: 'Detenerte de inmediato, pues las indicaciones del agente prevalecen' },
      { id: 'b', text: 'Avanzar porque el semáforo tiene prioridad sobre el agente' },
      { id: 'c', text: 'Tocar la bocina y cruzar con precaución' },
      { id: 'd', text: 'Girar a la derecha sin detenerte' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Avanzar porque el semáforo tiene prioridad sobre el agente' },
      { id: 'd2', text: 'Tocar la bocina y cruzar con precaución' },
      { id: 'd3', text: 'Girar a la derecha sin detenerte' },
      { id: 'd4', text: 'Esperar a que el semáforo cambie a rojo para moverte' },
      { id: 'd5', text: 'Cambiar de carril y seguir de largo' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 56 del Reglamento de Tránsito (AG 273-98) establece que las órdenes de los agentes de tránsito ocupan el primer lugar en la jerarquía de señales.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex2-giro-derecha-rojo',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '59',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: En Guatemala siempre está prohibido girar a la derecha cuando el semáforo está en luz roja.',
    options: [
      { id: 'a', text: 'Falso — Se permite si no hay señal que lo prohíba y cediendo el paso' },
      { id: 'b', text: 'Verdadero — Nunca se puede girar en rojo' },
    ],
    correctOptionId: 'a',
    explanation:
      'Según el Art. 59 del Reglamento 273-98, el giro a la derecha con luz roja está permitido siempre que no exista señal que lo prohíba y cediendo el paso a peatones y vehículos con vía.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm2-ex3-rotonda-prioridad',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '64',
    type: 'CLOZE',
    imageUrl: '/assets/exercises/m2_rotonda_prioridad.jpg',
    questionText:
      'En una rotonda o redondel, siempre tienen la vía los vehículos que ___ .',
    questionVariants: [
      'Al aproximarte a un redondel, debes ceder el paso porque tienen prioridad absoluta quienes ___ .',
      'De acuerdo con el Reglamento de Tránsito, en cualquier rotonda llevan la vía los carros que ___ .',
    ],
    options: [
      { id: 'a', text: 'ya se encuentran circulando dentro de la rotonda' },
      { id: 'b', text: 'ingresan desde la avenida más ancha' },
      { id: 'c', text: 'circulan a mayor velocidad' },
      { id: 'd', text: 'vienen por el lado izquierdo fuera del redondel' },
    ],
    distractorPool: [
      { id: 'd1', text: 'ingresan desde la avenida más ancha' },
      { id: 'd2', text: 'circulan a mayor velocidad' },
      { id: 'd3', text: 'vienen por el lado izquierdo fuera del redondel' },
      { id: 'd4', text: 'tocan la bocina antes de entrar' },
      { id: 'd5', text: 'conducen vehículos de mayor tamaño' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 64 del Reglamento de Tránsito (AG 273-98) otorga prioridad absoluta a quienes ya circulan dentro de la rotonda sobre quienes pretenden entrar.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex4-vehiculo-emergencia',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '67',
    type: 'SCENARIO',
    questionText:
      'Si escuchas una ambulancia acercándose detrás de ti con sirena y luces encendidas, ¿qué debes hacer?',
    questionVariants: [
      'Cuando viene una motobomba de bomberos o patrulla con sirena y luces de emergencia atrás de tu carril, ¿cómo debes reaccionar?',
      'Ante un vehículo de emergencia en servicio con sirena activa, ¿qué maniobra ordena el Reglamento?',
    ],
    options: [
      { id: 'a', text: 'Orillarte hacia la derecha y detenerte si es necesario para darle paso' },
      { id: 'b', text: 'Acelerar para que la ambulancia te siga' },
      { id: 'c', text: 'Frenar en seco en medio del carril izquierdo' },
      { id: 'd', text: 'Cambiar al carril izquierdo sin señalizar' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Acelerar para que la ambulancia te siga' },
      { id: 'd2', text: 'Frenar en seco en medio del carril izquierdo' },
      { id: 'd3', text: 'Cambiar al carril izquierdo sin poner pidevías' },
      { id: 'd4', text: 'Seguir a la misma velocidad hasta el próximo semáforo' },
      { id: 'd5', text: 'Subirte a la banqueta del lado izquierdo' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 67 del Reglamento 273-98 ordena orillarse hacia la derecha y detenerse si es necesario para ceder paso absoluto a vehículos de emergencia.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex5-paso-peatonal',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '75',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo garantiza la prioridad de paso de los peatones en pasos de cebra y aceras?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 75' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 180' },
      { id: 'c', text: 'Ley 132-96 · Art. 29' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 93' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 75 del Reglamento de Tránsito (AG 273-98) establece que los peatones tienen prioridad sobre los vehículos en pasos peatonales (cebras), aceras y al girar en esquinas.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm2-ex6-interseccion-sin-senal',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '64',
    type: 'CLOZE',
    questionText:
      'En una intersección sin semáforo ni señales de alto, tiene prioridad el vehículo que se aproxima por ___ .',
    questionVariants: [
      'Si llegas a un cruce de dos calles iguales sin rótulos de ALTO ni semáforos, lleva la vía quien viene por ___ .',
      'Cuando dos vehículos coinciden en una esquina no señalizada, debe pasar primero el que aparece por ___ .',
    ],
    options: [
      { id: 'a', text: 'la derecha' },
      { id: 'b', text: 'la izquierda' },
      { id: 'c', text: 'el carril central' },
      { id: 'd', text: 'el vehículo de mayor tamaño' },
    ],
    distractorPool: [
      { id: 'd1', text: 'la izquierda' },
      { id: 'd2', text: 'el carril central' },
      { id: 'd3', text: 'el vehículo de mayor tamaño' },
      { id: 'd4', text: 'quien llegue a mayor velocidad' },
      { id: 'd5', text: 'quien toque primero la bocina' },
    ],
    correctOptionId: 'a',
    explanation:
      'Según el Art. 64 del Reglamento 273-98, cuando dos vías no están señalizadas, tiene derecho de vía el vehículo que se aproxima por la derecha.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex7-luz-amarilla-semaforo',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '59',
    type: 'SCENARIO',
    questionText:
      'Si te acercas a un cruce a velocidad moderada y el semáforo cambia a amarillo con espacio para frenar sin riesgo, ¿qué debes hacer?',
    questionVariants: [
      'Cuando la luz verde del semáforo cambia a amarillo y todavía tienes distancia segura antes de la línea de parada, ¿qué indica la ley?',
      '¿Qué significa la luz amarilla del semáforo cuando aún puedes detener tu vehículo con seguridad?',
    ],
    options: [
      { id: 'a', text: 'Detenerte antes de la línea de parada porque advierte cambio próximo a rojo' },
      { id: 'b', text: 'Acelerar al máximo para cruzar antes de que cambie' },
      { id: 'c', text: 'Detenerte justo en medio de la intersección' },
      { id: 'd', text: 'Tocar la bocina y seguir sin reducir velocidad' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Acelerar al máximo para cruzar antes de que cambie' },
      { id: 'd2', text: 'Detenerte justo en medio de la intersección' },
      { id: 'd3', text: 'Tocar la bocina y seguir sin bajar la velocidad' },
      { id: 'd4', text: 'Cambiar de carril bruscamente para pasar primero' },
      { id: 'd5', text: 'Encender las luces altas para advertir el cruce' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 59 del Reglamento 273-98 indica que la luz amarilla advierte cambio próximo a rojo y obliga a detenerse si es posible hacerlo con seguridad.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex8-jerarquia-obras',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '56',
    type: 'CLOZE',
    questionText:
      'En la jerarquía de señales del Artículo 56, inmediatamente después de las indicaciones de los agentes de tránsito prevalecen ___ .',
    options: [
      { id: 'a', text: 'las señales circunstanciales y de obras' },
      { id: 'b', text: 'las marcas pintadas sobre el pavimento' },
      { id: 'c', text: 'las señales verticales informativas' },
      { id: 'd', text: 'los rótulos comerciales' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 56 del Reglamento 273-98 fija el orden: 1) Agentes, 2) Señales circunstanciales/obras, 3) Semáforos, 4) Señales verticales, 5) Marcas en el pavimento.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },

  // --- Nuevos ejercicios Módulo 2 (19 ejercicios) ---
  {
    slug: 'm2-ex9-obediencia-ley-5',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '5',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo de la Ley de Tránsito obliga a todo usuario de la vía pública a cumplir la ley y las señales verbales o manuales de los agentes?',
    options: [
      { id: 'a', text: 'Ley 132-96 · Art. 5' },
      { id: 'b', text: 'Ley 132-96 · Art. 22' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 154' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 180' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 5 del Decreto 132-96 establece la obligación general de acatar la ley, el reglamento y las órdenes de los agentes.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm2-ex10-obstaculos-via-11',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '11',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Cualquier vecino puede colocar toneles o cadenas en la calle frente a su casa para reservar parqueo sin permiso municipal.',
    options: [
      { id: 'a', text: 'Falso — El Art. 11 prohíbe colocar obstáculos que impidan el libre tránsito' },
      { id: 'b', text: 'Verdadero — Cada propietario es dueño de la calle frente a su casa' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 11 de la Ley de Tránsito (Decreto 132-96) prohíbe colocar obstáculos o materiales que impidan el libre tránsito sin autorización oficial.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex11-deberes-peaton-12',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '12',
    type: 'SCENARIO',
    questionText:
      'Un peatón cruza una avenida de varios carriles a mitad de la cuadra donde no hay paso de cebra ni semáforo, habiendo una pasarela a pocos metros. ¿Qué indica el Art. 12?',
    options: [
      { id: 'a', text: 'Los peatones deben cruzar por esquinas o zonas demarcadas respetando las señales' },
      { id: 'b', text: 'Los peatones pueden cruzar por cualquier punto sin ninguna obligación' },
      { id: 'c', text: 'El Art. 12 solo regula a las motocicletas' },
      { id: 'd', text: 'Las pasarelas son exclusivas para ciclistas' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 12 del Decreto 132-96 garantiza la prioridad del peatón en aceras y pasos demarcados, pero también le exige cruzar por zonas seguras.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex12-conduccion-prudente-13',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '13',
    type: 'CLOZE',
    questionText:
      'Según el Artículo 13 de la Ley de Tránsito, todo conductor debe conducir con diligencia y precaución, adaptando su velocidad a las condiciones de la vía, clima y ___ .',
    options: [
      { id: 'a', text: 'tráfico' },
      { id: 'b', text: 'marca del vehículo' },
      { id: 'c', text: 'color de la calcomanía' },
      { id: 'd', text: 'música de la radio' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 13 del Decreto 132-96 consagra la conducción prudente y la adaptación de la velocidad a la vía, clima y tráfico.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex13-semaforo-intermitente-rojo',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '59',
    type: 'SCENARIO',
    imageUrl: '/assets/exercises/signal_alto.svg',
    questionText:
      'Si de noche encuentras un semáforo con luz roja parpadeante, ¿cómo debes pasar?',
    questionVariants: [
      'Al llegar a una esquina donde el semáforo tiene luz roja intermitente (o una señal octogonal de ALTO), ¿qué debes hacer?',
      'Cuando ves una señal de ALTO o un semáforo parpadeando en rojo en un cruce nocturno, ¿cuál es el paso correcto?',
    ],
    options: [
      { id: 'a', text: 'Realizar alto total, verificar que no vengan vehículos con vía y luego cruzar' },
      { id: 'b', text: 'Seguir de largo sin frenar porque está dañado' },
      { id: 'c', text: 'Esperar hasta que cambie a verde fijo' },
      { id: 'd', text: 'Activar luces altas y acelerar' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Seguir de largo sin frenar porque está dañado' },
      { id: 'd2', text: 'Esperar detenido hasta que amanezca' },
      { id: 'd3', text: 'Activar luces altas y acelerar para pasar rápido' },
      { id: 'd4', text: 'Solo bajar un poco la velocidad sin detenerte' },
      { id: 'd5', text: 'Tocar la bocina y cruzar sin mirar' },
    ],
    correctOptionId: 'a',
    explanation:
      'La luz roja obliga a detenerse antes de la línea de parada; en modo intermitente equivale a una señal de ALTO antes de continuar con precaución.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex14-pendiente-cuesta-85',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '85',
    type: 'SCENARIO',
    questionText:
      'Si vas bajando por una cuesta estrecha donde no caben dos carros a la par y viene un camión subiendo, ¿quién tiene la vía?',
    questionVariants: [
      'En una carretera empinada y angosta de un solo carril, se encuentran un vehículo que sube y otro que baja. ¿Quién tiene prioridad de paso?',
      'Cuando manejas en una pendiente muy estrecha donde solo cabe un vehículo a la vez, ¿quién pasa primero?',
    ],
    options: [
      { id: 'a', text: 'El vehículo que asciende (va subiendo) tiene prioridad de paso' },
      { id: 'b', text: 'El vehículo que desciende tiene prioridad' },
      { id: 'c', text: 'El vehículo más liviano siempre pasa primero' },
      { id: 'd', text: 'Ninguno, deben retroceder ambos' },
    ],
    distractorPool: [
      { id: 'd1', text: 'El vehículo que va bajando tiene prioridad' },
      { id: 'd2', text: 'El vehículo más liviano siempre pasa primero' },
      { id: 'd3', text: 'Quien tenga las luces encendidas pasa primero' },
      { id: 'd4', text: 'El vehículo de menor antigüedad' },
      { id: 'd5', text: 'Quien toque la bocina primero' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 85 del Reglamento 273-98 otorga prioridad de paso al vehículo que sube la pendiente en tramos estrechos.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm2-ex15-salida-garaje-88',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '88',
    type: 'CLOZE',
    questionText:
      'Al salir de un garaje o estacionamiento privado para incorporarse a la calle, el conductor debe ceder el paso absoluto a los ___ de la acera y a los vehículos en la calzada.',
    options: [
      { id: 'a', text: 'peatones' },
      { id: 'b', text: 'vehículos estacionados' },
      { id: 'c', text: 'rótulos luminosos' },
      { id: 'd', text: 'semáforos apagados' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 88 del Reglamento 273-98 obliga a ceder el paso primero a los peatones que transitan por la acera y luego a los vehículos de la vía.',
    applicableLicenses: ['C', 'B', 'A', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex16-carril-aceleracion-90',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '90',
    type: 'SCENARIO',
    imageUrl: '/assets/exercises/signal_ceda.svg',
    questionText:
      'Cuando entras a un paso a desnivel por un carril de aceleración, ¿quién tiene la vía?',
    questionVariants: [
      'Si ves la señal triangular de CEDA EL PASO al incorporarte desde una rampa hacia una vía rápida, ¿quién pasa primero?',
      'Al entrar a una autopista o periférico desde un carril lateral de incorporación, ¿a quién debes cederle el paso?',
    ],
    options: [
      { id: 'a', text: 'Los vehículos que ya circulan por la vía principal' },
      { id: 'b', text: 'Quien viene ingresando por la rampa' },
      { id: 'c', text: 'Quien toque la bocina primero' },
      { id: 'd', text: 'El vehículo de mayor altura' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Quien viene entrando por la rampa lateral' },
      { id: 'd2', text: 'Quien toque la bocina primero' },
      { id: 'd3', text: 'El vehículo de mayor altura' },
      { id: 'd4', text: 'Quien acelere más rápido en la curva' },
      { id: 'd5', text: 'Siempre las motocicletas que van por la orilla' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 90 del Reglamento 273-98 establece que quien ingresa desde un carril de aceleración o rampa debe ceder el paso a quienes ya circulan en la vía principal.',
    applicableLicenses: ['A', 'B', 'C', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex17-dano-senales-184ter',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '184 Ter',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo sanciona con Q1,000.00 a quien destruya, altere o retire señales de tránsito o semáforos?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 184 Ter' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 180' },
      { id: 'c', text: 'Ley 132-96 · Art. 15' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 45' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 184 Ter del Reglamento 273-98 sanciona con Q1,000.00 el daño o retiro de señales de tránsito o semáforos, más el pago de la reparación.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm2-ex18-rotonda-mito-entrada',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '64',
    type: 'MYTH_BUSTER',
    imageUrl: '/assets/exercises/m2_rotonda_prioridad.jpg',
    questionText:
      'Mito o realidad: En una rotonda tiene preferencia el vehículo que entra desde la calle principal sobre el que ya está girando adentro.',
    options: [
      { id: 'a', text: 'Falso — Quien ya circula dentro de la rotonda siempre tiene prioridad absoluta' },
      { id: 'b', text: 'Verdadero — Quien entra por la derecha tiene la vía' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 64 del Reglamento 273-98 aclara que en rotondas tienen prioridad absoluta quienes ya circulan dentro.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex19-jerarquia-marcas-pavimento',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '56',
    type: 'CLOZE',
    questionText:
      'En el orden de prioridad de señales del Artículo 56, el nivel jerárquico más bajo corresponde a ___ .',
    options: [
      { id: 'a', text: 'las marcas sobre el pavimento' },
      { id: 'b', text: 'los semáforos' },
      { id: 'c', text: 'los agentes de tránsito' },
      { id: 'd', text: 'las señales de obras' },
    ],
    correctOptionId: 'a',
    explanation:
      'Según el Art. 56, las marcas viales sobre el pavimento ocupan el quinto lugar detrás de agentes, obras, semáforos y señales verticales.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm2-ex20-giro-esquina-peaton',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '75',
    type: 'SCENARIO',
    questionText:
      'Si tienes luz verde para cruzar a la derecha, pero hay peatones cruzando la calle a la que vas a entrar, ¿quién pasa primero?',
    questionVariants: [
      'Cuando vas a doblar en una esquina con luz verde y encuentras personas cruzando el paso de cebra, ¿qué debes hacer?',
      'Al girar hacia otra calle donde hay peatones atravesando la calzada, ¿quién tiene prioridad según el Art. 75?',
    ],
    options: [
      { id: 'a', text: 'Los peatones tienen prioridad de paso; debes esperar a que terminen de cruzar' },
      { id: 'b', text: 'Tú tienes la vía por la luz verde del semáforo' },
      { id: 'c', text: 'Pitas para que el peatón corra' },
      { id: 'd', text: 'Pasas detrás de ellos sin detenerte' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Tú tienes la vía por la luz verde del semáforo' },
      { id: 'd2', text: 'Pitas para que el peatón corra más rápido' },
      { id: 'd3', text: 'Pasas pegado detrás de ellos sin detenerte' },
      { id: 'd4', text: 'Los peatones solo tienen vía si hay puente peatonal' },
      { id: 'd5', text: 'Aceleras para cruzar antes que ellos' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 75 del Reglamento 273-98 otorga prioridad al peatón al girar un vehículo hacia otra vía donde existan peatones cruzando.',
    applicableLicenses: ['C', 'M', 'B', 'A'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex21-emergencia-moto',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '67',
    type: 'SCENARIO',
    questionText:
      'Circulas en motocicleta (Licencia M) y escuchas una motobomba de bomberos acercándose con sirena. ¿Qué debes evitar hacer?',
    options: [
      { id: 'a', text: 'Pegarte detrás de la motobomba aprovechando el espacio que abre en el tráfico' },
      { id: 'b', text: 'Orillarte hacia la derecha y ceder el paso' },
      { id: 'c', text: 'Reducir la velocidad con precaución' },
      { id: 'd', text: 'Detenerte si es necesario para despejar el carril' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 67 exige facilitar el paso orillándose a la derecha; seguir de cerca a vehículos de emergencia es peligroso e ilegal.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex22-prioridad-maquinaria-via',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '13',
    type: 'SCENARIO',
    questionText:
      'Conduces maquinaria agrícola (Licencia E) incorporándote desde un camino rural a una carretera asfaltada. ¿Qué debes hacer?',
    options: [
      { id: 'a', text: 'Detenerte, respetar el derecho de vía de la carretera y entrar solo cuando sea seguro' },
      { id: 'b', text: 'Ingresar sin detenerte por el tamaño de la maquinaria' },
      { id: 'c', text: 'Obligar a los carros a frenar usando la bocina' },
      { id: 'd', text: 'Circular en sentido contrario hasta hallar retorno' },
    ],
    correctOptionId: 'a',
    explanation:
      'Conforme al Art. 13 del Decreto 132-96 y Art. 88 del Reglamento 273-98, quien se incorpora a una vía principal debe ceder el paso y conducir con diligencia.',
    applicableLicenses: ['E'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex23-luz-verde-bloqueo',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '59',
    type: 'SCENARIO',
    questionText:
      'El semáforo está en verde para ti, pero los vehículos adelante están completamente detenidos al otro lado del cruce. ¿Debes avanzar?',
    questionVariants: [
      'Tienes luz verde, pero ves que la cola de carros no cabe al otro lado de la intersección. ¿Qué debes hacer?',
      'Para no quedar atravesado estorbando el paso cuando cambie el semáforo, ¿debes entrar al cruce si adelante está trancado?',
    ],
    options: [
      { id: 'a', text: 'No, debes esperar antes de la línea de parada para no quedar bloqueando la intersección' },
      { id: 'b', text: 'Sí, hay que avanzar hasta donde llegue la cola' },
      { id: 'c', text: 'Sí, para no perder el cambio de luz' },
      { id: 'd', text: 'Solo si conduces transporte pesado' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Sí, hay que avanzar hasta donde llegue la cola' },
      { id: 'd2', text: 'Sí, para no perder el cambio de luz verde' },
      { id: 'd3', text: 'Solo si conduces transporte pesado o bus' },
      { id: 'd4', text: 'Sí, tocando la bocina para que se muevan' },
      { id: 'd5', text: 'Únicamente si vas en el carril izquierdo' },
    ],
    correctOptionId: 'a',
    explanation:
      'Quedar detenido dentro de una intersección obstruye el paso transversal cuando cambia el semáforo.',
    applicableLicenses: ['C', 'B', 'A', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex24-articulo-emergencia-67',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '67',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo del Reglamento de Tránsito establece la prioridad absoluta para ambulancias, bomberos y PNC con sirena encendida?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 67' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 10' },
      { id: 'c', text: 'Ley 132-96 · Art. 33' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 154' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 67 del Reglamento 273-98 regula el paso preferente para vehículos de emergencia.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm2-ex25-pendiente-articulo-85',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '85',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo regula la prioridad de paso en pendientes y tramos estrechos a favor del vehículo que asciende?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 85' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 19' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 184' },
      { id: 'd', text: 'Ley 132-96 · Art. 2' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 85 del Reglamento 273-98 otorga prioridad en cuestas estrechas al vehículo que va subiendo.',
    applicableLicenses: ['A', 'B', 'C', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm2-ex26-transporte-pesado-paso-desnivel',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '90',
    type: 'SCENARIO',
    questionText:
      'Conduces un camión de carga (Licencia A/B) por una rampa de acceso hacia una autopista. ¿Qué debes hacer antes de incorporarte?',
    options: [
      { id: 'a', text: 'Ceder el paso a los vehículos que ya circulan por la vía principal y señalizar' },
      { id: 'b', text: 'Entrar directamente porque el camión tarda en acelerar' },
      { id: 'c', text: 'Detenerte en el carril izquierdo de la autopista' },
      { id: 'd', text: 'Apagar las luces direccionales al entrar' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 90 obliga a ceder el paso desde carriles de aceleración a quienes ya circulan por la vía principal.',
    applicableLicenses: ['A', 'B'],
    difficulty: 1,
  },
  {
    slug: 'm2-ex27-cebra-moto',
    moduleSlug: 'senalizacion-y-prioridad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '75',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: En motocicleta puedes detenerte encima de las franjas blancas del paso de cebra mientras esperas la luz verde del semáforo.',
    options: [
      { id: 'a', text: 'Falso — El paso peatonal debe quedar libre para los peatones' },
      { id: 'b', text: 'Verdadero — Las motos ocupan poco espacio y pueden pararse ahí' },
    ],
    correctOptionId: 'a',
    explanation:
      'Conforme al Art. 59 y Art. 75 del Reglamento 273-98, la detención debe hacerse antes de la línea de parada dejando libre el paso de cebra.',
    applicableLicenses: ['M', 'C'],
    difficulty: 1,
  },
];

