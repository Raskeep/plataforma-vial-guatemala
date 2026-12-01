import type { SeedExercise } from '../seed-types.js';

export const MODULE_3_EXERCISES: SeedExercise[] = [
  // --- Existentes (conservando slugs) ---
  {
    slug: 'm3-ex1-zona-escolar',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '110',
    type: 'CLOZE',
    imageUrl: '/assets/exercises/m3_zona_escolar.jpg',
    questionText:
      'En zonas escolares, hospitalarias o de alta concentración peatonal, la velocidad máxima permitida es de ___ km/h.',
    questionVariants: [
      'Cuando pasas frente a una escuela, colegio u hospital en horario de clases o visitas, debes bajar tu velocidad a ___ km/h.',
      'Según el Artículo 110 del Reglamento, en áreas escolares y hospitales el límite máximo permitido es de ___ km/h.',
    ],
    options: [
      { id: 'a', text: '25 a 30' },
      { id: 'b', text: '50 a 60' },
      { id: 'c', text: '70 a 80' },
      { id: 'd', text: '45 a 55' },
    ],
    distractorPool: [
      { id: 'd1', text: '50 a 60' },
      { id: 'd2', text: '70 a 80' },
      { id: 'd3', text: '45 a 55' },
      { id: 'd4', text: '60 a 70' },
      { id: 'd5', text: '80 a 90' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 110 del Reglamento 273-98 fija un máximo de 25 a 30 km/h en zonas escolares y hospitalarias, y hasta 60 km/h en vías urbanas principales.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex2-rebasar-curva',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '93',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Se puede rebasar en una curva o sobre línea amarilla continua si el carro de adelante va muy despacio.',
    options: [
      { id: 'a', text: 'Falso — Está estrictamente prohibido rebasar sin visibilidad o en línea continua' },
      { id: 'b', text: 'Verdadero — Si pitas antes de pasar, está permitido' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 93 del Reglamento 273-98 prohíbe estrictamente adelantar en curvas, puentes, intersecciones, pasos peatonales y donde exista línea continua.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex3-uso-direccionales',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '96',
    type: 'SCENARIO',
    questionText:
      'Cuando vas a cambiar de carril en una avenida con tráfico fluido, ¿en qué momento debes poner tus pidevías?',
    questionVariants: [
      'Si vas a doblar en la próxima esquina o incorporarte a otro carril, ¿cuándo debes encender las luces direccionales?',
      'Antes de iniciar un viraje o cambiarte de carril, ¿cómo y cuándo exige la ley que avises a los demás conductores?',
    ],
    options: [
      { id: 'a', text: 'Con suficiente anticipación antes de iniciar el movimiento' },
      { id: 'b', text: 'Justo cuando ya estás a mitad del otro carril' },
      { id: 'c', text: 'Únicamente de noche' },
      { id: 'd', text: 'Solo si hay un agente de tránsito cerca' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Justo cuando ya estás a mitad del otro carril' },
      { id: 'd2', text: 'Únicamente de noche o con lluvia' },
      { id: 'd3', text: 'Solo si ves un agente de tránsito cerca' },
      { id: 'd4', text: 'Después de completar el giro' },
      { id: 'd5', text: 'No es necesario si miras por el espejo' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 96 del Reglamento 273-98 exige anunciar todo giro, cambio de carril o detención con suficiente anticipación mediante direccionales o señales manuales.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex4-estacionar-esquina',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '154',
    type: 'CLOZE',
    questionText:
      'De acuerdo con el Artículo 154 del Reglamento de Tránsito, está prohibido estacionar en esquinas a menos de ___ metros de la intersección.',
    questionVariants: [
      'Para no tapar la visibilidad en un cruce de calles, la distancia mínima que debes dejar libre al parquear cerca de una esquina es de ___ metros.',
      'Según la norma de estacionamiento en Guatemala, no puedes dejar tu vehículo a menos de ___ metros de una esquina.',
    ],
    options: [
      { id: 'a', text: '5' },
      { id: 'b', text: '1' },
      { id: 'c', text: '15' },
      { id: 'd', text: '20' },
    ],
    distractorPool: [
      { id: 'd1', text: '1' },
      { id: 'd2', text: '15' },
      { id: 'd3', text: '20' },
      { id: 'd4', text: '2' },
      { id: 'd5', text: '30' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 154 del Reglamento 273-98 prohíbe estacionarse a menos de 5 metros de las esquinas, así como frente a hidrantes, rampas, aceras y bordillos amarillos o rojos.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm3-ex5-carretera-pesado',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '111',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo establece límites diferenciados en carretera entre vehículos livianos (80-90 km/h) y transporte pesado/buses (60-70 km/h)?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 111' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 181' },
      { id: 'c', text: 'Ley 132-96 · Art. 14' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 48 Bis' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 111 del Reglamento 273-98 regula las velocidades máximas en carreteras extraurbanas diferenciando vehículos livianos de transporte pesado y autobuses.',
    applicableLicenses: ['A', 'B', 'C', 'M'],
    difficulty: 2,
  },
  {
    slug: 'm3-ex6-velocidad-carretera-liviano',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '111',
    type: 'SCENARIO',
    questionText:
      'Si manejas un carro particular en carretera abierta sin señales especiales, ¿cuál es la velocidad máxima permitida?',
    questionVariants: [
      'Cuando viajas en un automóvil liviano o pickup por una autopista o carretera interdepartamental, ¿cuál es el rango máximo legal?',
      'De acuerdo con el Artículo 111, ¿hasta qué velocidad puede circular un vehículo liviano en carretera abierta?',
    ],
    options: [
      { id: 'a', text: 'Entre 80 y 90 km/h según la señalización del tramo' },
      { id: 'b', text: 'Hasta 130 km/h en el carril izquierdo' },
      { id: 'c', text: 'Máximo 40 km/h' },
      { id: 'd', text: 'Sin límite de velocidad en autopista' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Hasta 130 km/h en el carril izquierdo' },
      { id: 'd2', text: 'Máximo 40 km/h' },
      { id: 'd3', text: 'Sin límite de velocidad en autopista' },
      { id: 'd4', text: 'Hasta 110 km/h siempre' },
      { id: 'd5', text: 'Máximo 50 km/h' },
    ],
    correctOptionId: 'a',
    explanation:
      'Conforme al Art. 111 del Reglamento 273-98, el límite máximo para vehículos livianos en carreteras es de 80 a 90 km/h según lo indicado en el tramo.',
    applicableLicenses: ['C', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex7-velocidad-urbana-principal',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '110',
    type: 'CLOZE',
    questionText:
      'En vías urbanas principales donde no exista otra señalización específica, el límite máximo de velocidad es de ___ km/h.',
    questionVariants: [
      'Al manejar por un bulevar o calzada principal de la ciudad sin rótulos distintos, la velocidad máxima permitida es de ___ km/h.',
      'Según el Artículo 110 del Reglamento, en arterias urbanas principales no puedes exceder los ___ km/h.',
    ],
    options: [
      { id: 'a', text: '60' },
      { id: 'b', text: '80' },
      { id: 'c', text: '90' },
      { id: 'd', text: '25' },
    ],
    distractorPool: [
      { id: 'd1', text: '80' },
      { id: 'd2', text: '90' },
      { id: 'd3', text: '25' },
      { id: 'd4', text: '100' },
      { id: 'd5', text: '15' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 110 del Reglamento 273-98 establece 60 km/h como máximo en vías urbanas principales, 40 km/h en secundarias y 25-30 km/h en zonas escolares.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex8-estacionar-hidrante-rampa',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '154',
    type: 'SCENARIO',
    questionText:
      'Si necesitas parar 3 minutos para recoger un paquete y solo hay espacio frente a una rampa para silla de ruedas, ¿puedes estacionarte ahí?',
    questionVariants: [
      'Un conductor deja su vehículo estacionado frente a un hidrante o rampa de discapacidad "solo por dos minutos". ¿Es legal?',
      'Si encuentras un espacio libre frente a un paso de cebra o una rampa peatonal, ¿está permitido parquear con intermitentes?',
    ],
    options: [
      { id: 'a', text: 'No, el Art. 154 prohíbe estacionar frente a rampas, hidrantes y pasos peatonales' },
      { id: 'b', text: 'Sí, si dejas encendidas las luces de emergencia' },
      { id: 'c', text: 'Sí, mientras no bajes del vehículo por más de 5 minutos' },
      { id: 'd', text: 'Solo si es en horario nocturno' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Sí, si dejas encendidas las luces de emergencia' },
      { id: 'd2', text: 'Sí, mientras no bajes del carro por más de 5 minutos' },
      { id: 'd3', text: 'Solo si es en horario nocturno' },
      { id: 'd4', text: 'Sí, si no hay bordillo pintado de amarillo' },
      { id: 'd5', text: 'Únicamente los fines de semana' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 154 del Reglamento 273-98 prohíbe estacionar en rampas para personas con discapacidad, hidrantes, aceras, pasos peatonales y doble fila.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex9-maquinaria-velocidad-carretera',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '110',
    type: 'SCENARIO',
    questionText:
      'Operas maquinaria agrícola o industrial (Licencia E) trasladándose por un tramo urbano señalizado. ¿Qué precaución debes priorizar?',
    options: [
      { id: 'a', text: 'Respetar los límites urbanos reducidos y señalizar maniobras con anticipación' },
      { id: 'b', text: 'Circular a 90 km/h por el carril izquierdo' },
      { id: 'c', text: 'Omitir el uso de direccionales por el tamaño del equipo' },
      { id: 'd', text: 'Estacionar sobre la acera cuando haya tráfico' },
    ],
    correctOptionId: 'a',
    explanation:
      'Los Art. 96 y 110 del Reglamento 273-98 obligan a respetar los límites de velocidad urbanos y anunciar toda maniobra con anticipación.',
    applicableLicenses: ['E'],
    difficulty: 1,
  },

  // --- Nuevos ejercicios Módulo 3 (19 ejercicios) ---
  {
    slug: 'm3-ex10-horario-luces-45',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '45',
    type: 'CLOZE',
    questionText:
      'Todo vehículo debe circular con sus luces encendidas desde las ___ hasta las 6:00 a.m., o de día ante lluvia intensa o neblina.',
    questionVariants: [
      'El horario obligatorio para encender las luces de tu vehículo inicia a las ___ y termina a las 6:00 de la mañana.',
      'Aunque haya alumbrado público, la ley exige encender las luces de tu carro desde las ___ hasta el amanecer.',
    ],
    options: [
      { id: 'a', text: '18:00 horas (6:00 p.m.)' },
      { id: 'b', text: '20:00 horas (8:00 p.m.)' },
      { id: 'c', text: '22:00 horas (10:00 p.m.)' },
      { id: 'd', text: '16:00 horas (4:00 p.m.)' },
    ],
    distractorPool: [
      { id: 'd1', text: '20:00 horas (8:00 p.m.)' },
      { id: 'd2', text: '22:00 horas (10:00 p.m.)' },
      { id: 'd3', text: '16:00 horas (4:00 p.m.)' },
      { id: 'd4', text: '19:30 horas (7:30 p.m.)' },
      { id: 'd5', text: '21:00 horas (9:00 p.m.)' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 45 del Reglamento 273-98 obliga a encender las luces de 6:00 p.m. a 6:00 a.m. y de día cuando haya lluvia fuerte o neblina.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex11-cambio-luz-alta-150m',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '46',
    type: 'CLOZE',
    questionText:
      'En carretera, cuando te cruzas de noche con otro carro de frente, debes cambiar de luz alta a luz baja al menos a ___ metros de distancia.',
    questionVariants: [
      'Para no encandilar al conductor que viene en sentido contrario por carretera, debes bajar las luces altas al menos a ___ metros.',
      'Según el Artículo 46, el cambio de luz alta a baja en carretera debe hacerse mínimo a ___ metros antes de cruzarse.',
    ],
    options: [
      { id: 'a', text: '150' },
      { id: 'b', text: '20' },
      { id: 'c', text: '50' },
      { id: 'd', text: '10' },
    ],
    distractorPool: [
      { id: 'd1', text: '20' },
      { id: 'd2', text: '50' },
      { id: 'd3', text: '10' },
      { id: 'd4', text: '30' },
      { id: 'd5', text: '1000' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 46 del Reglamento 273-98 exige cambiar a luz baja al menos 150 metros antes de cruzarse con otro vehículo o al seguir de cerca a uno.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm3-ex12-barras-led-prohibidas',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '47',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: En un pickup o carro particular puedes manejar en la ciudad con barras LED todoterreno encendidas para alumbrar mejor.',
    options: [
      { id: 'a', text: 'Falso — El Art. 47 prohíbe luces deslumbrantes, estrobos y barras no autorizadas' },
      { id: 'b', text: 'Verdadero — Cualquier luz adicional está permitida' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 47 del Reglamento 273-98 prohíbe instalar y usar luces deslumbrantes, estroboscópicas o de colores no autorizados en vehículos particulares.',
    applicableLicenses: ['C', 'B', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex13-intermitentes-bajo-lluvia',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '48',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Cuando llueve fuerte en carretera, lo correcto es manejar avanzando con las cuatro luces intermitentes encendidas.',
    options: [
      { id: 'a', text: 'Falso — Las intermitentes son para detención por avería; bajo lluvia usa luces bajas y neblineras' },
      { id: 'b', text: 'Verdadero — Siempre se debe circular con cuatro vías en lluvia' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 48 del Reglamento 273-98 reserva las intermitentes para vehículos detenidos por avería o peligro y las neblineras/luces bajas para lluvia o neblina.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm3-ex14-bocina-hospitales-50',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '50',
    type: 'SCENARIO',
    questionText:
      'Hay tráfico detenido frente a un hospital y el carro de adelante tarda 3 segundos en arrancar. ¿Es correcto tocar la bocina insistentemente?',
    questionVariants: [
      'Si estás en un embotellamiento frente a una escuela o clínica, ¿para qué únicamente permite el Reglamento usar la bocina?',
      'Un conductor toca el claxon repetidamente para apurar al carro de adelante en un semáforo. ¿Qué establece el Art. 50?',
    ],
    options: [
      { id: 'a', text: 'No, el Art. 50 prohíbe el uso innecesario de la bocina, especialmente frente a hospitales y escuelas' },
      { id: 'b', text: 'Sí, para agilizar la fila' },
      { id: 'c', text: 'Sí, si estás en el carril izquierdo' },
      { id: 'd', text: 'Solo después de las 8:00 p.m.' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Sí, para agilizar la fila en hora pico' },
      { id: 'd2', text: 'Sí, si estás en el carril izquierdo' },
      { id: 'd3', text: 'Solo después de las 8:00 p.m.' },
      { id: 'd4', text: 'Sí, dando tres toques cortos' },
      { id: 'd5', text: 'Únicamente si el vehículo es de transporte público' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 50 del Reglamento 273-98 limita el uso de la bocina a prevenir accidentes o peligros inminentes.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex15-luces-freno-reversa-52',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '52',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo exige que todo vehículo tenga luces rojas de freno (stop) y luces blancas de retroceso funcionando?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 52' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 19' },
      { id: 'c', text: 'Ley 132-96 · Art. 31' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 175' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 52 del Reglamento 273-98 obliga a contar con luces rojas de freno y blancas de retroceso en buen estado.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm3-ex16-reflectores-traseros-53',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '53',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo obliga a portar luces de posición (cuartos) y reflectores rojos posteriores para ser visible aun con el motor apagado?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 53' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 104' },
      { id: 'c', text: 'Ley 132-96 · Art. 8' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 180' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 53 del Reglamento 273-98 regula las luces de posición y los reflectores traseros.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm3-ex17-carril-derecho-78',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '78',
    type: 'CLOZE',
    questionText:
      'Según el Artículo 78, en vías de dos o más carriles por sentido el carril izquierdo debe usarse únicamente para ___ o virar a la izquierda.',
    options: [
      { id: 'a', text: 'adelantar (rebasar)' },
      { id: 'b', text: 'estacionarse' },
      { id: 'c', text: 'circular más despacio' },
      { id: 'd', text: 'descargar mercadería' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 78 del Reglamento 273-98 ordena circular por la derecha y reservar el carril izquierdo para adelantar o girar a la izquierda.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex18-distancia-ciclista-80',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '80',
    type: 'CLOZE',
    questionText:
      'Al rebasar a un ciclista o motociclista, todo conductor debe guardar una distancia lateral mínima de seguridad de al menos ___ metros.',
    questionVariants: [
      'Cuando pasas al lado de una bicicleta o motocicleta en la calle, debes dejar un espacio lateral libre de al menos ___ metros.',
      'Para no desestabilizar a un ciclista al adelantarlo, el Artículo 80 exige guardar una separación mínima de ___ metros.',
    ],
    options: [
      { id: 'a', text: '1.5' },
      { id: 'b', text: '0.3' },
      { id: 'c', text: '0.5' },
      { id: 'd', text: '5.0' },
    ],
    distractorPool: [
      { id: 'd1', text: '0.3' },
      { id: 'd2', text: '0.5' },
      { id: 'd3', text: '5.0' },
      { id: 'd4', text: '0.8' },
      { id: 'd5', text: '10.0' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 80 del Reglamento 273-98 exige mantener al menos 1.5 metros de distancia lateral al adelantar ciclistas o motociclistas.',
    applicableLicenses: ['C', 'B', 'A', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm3-ex19-distancia-seguimiento-82',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '82',
    type: 'SCENARIO',
    questionText:
      'Conduces en autopista detrás de un pickup y vas muy pegado a su parachoques. El pickup frena de golpe y lo chocas por detrás. ¿Qué artículo incumpliste?',
    options: [
      { id: 'a', text: 'El Art. 82, que obliga a mantener una distancia prudente de seguimiento para frenar sin colisionar' },
      { id: 'b', text: 'Ninguno, la culpa siempre es del vehículo que frena' },
      { id: 'c', text: 'El Art. 14 de la Ley de Tránsito' },
      { id: 'd', text: 'El Art. 154 sobre estacionamiento' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 82 del Reglamento 273-98 obliga a guardar distancia suficiente para detenerse con seguridad ante un frenado brusco.',
    applicableLicenses: ['C', 'B', 'A', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex20-posicion-virajes-99',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '99',
    type: 'SCENARIO',
    questionText:
      'Vas por el carril izquierdo de una avenida de tres carriles y de último momento decides cruzar a la derecha atravesando dos carriles. ¿Qué establece el Art. 99?',
    options: [
      { id: 'a', text: 'Debes ubicarte con anticipación en el carril derecho más próximo al bordillo antes de virar' },
      { id: 'b', text: 'Puedes cruzar desde cualquier carril si pones las intermitentes' },
      { id: 'c', text: 'Solo está prohibido si hay un bus cerca' },
      { id: 'd', text: 'Es obligatorio acelerar al cruzar' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 99 del Reglamento 273-98 exige posicionarse con anticipación en el carril derecho para girar a la derecha o junto al eje central para girar a la izquierda.',
    applicableLicenses: ['C', 'B', 'A', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex21-giro-en-u-prohibido-100',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '100',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo prohíbe realizar giros en "U" en puentes, túneles, curvas y sobre doble línea continua?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 100' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 34' },
      { id: 'c', text: 'Ley 132-96 · Art. 16' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 53' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 100 del Reglamento 273-98 prohíbe giros en "U" en curvas, puentes, túneles, pasos a desnivel y doble línea continua.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm3-ex22-pantallas-distractores-102',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '102',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Está permitido llevar una película o video reproduciéndose en la pantalla del tablero visible al conductor mientras manejas.',
    options: [
      { id: 'a', text: 'Falso — El Art. 102 prohíbe pantallas de video o dispositivos que distraigan la atención visual' },
      { id: 'b', text: 'Verdadero — Si el volumen está bajo no hay problema' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 102 del Reglamento 273-98 prohíbe celulares sin manos libres y pantallas de video que distraigan al conductor.',
    applicableLicenses: ['C', 'B', 'A'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex23-marcha-atras-104',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '104',
    type: 'SCENARIO',
    questionText:
      'Si te pasaste 30 metros de la salida en un paso a desnivel o autopista, ¿puedes poner retroceso para regresar?',
    options: [
      { id: 'a', text: 'No, el Art. 104 prohíbe circular en marcha atrás salvo maniobras mínimas de parqueo o vía sin salida' },
      { id: 'b', text: 'Sí, si pones las luces de emergencia' },
      { id: 'c', text: 'Sí, por el hombro derecho' },
      { id: 'd', text: 'Solo si no vienen carros cerca' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 104 del Reglamento 273-98 prohíbe retroceder excepto la distancia mínima indispensable para estacionar o salir cuando no hay paso adelante.',
    applicableLicenses: ['C', 'B', 'A', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex24-abrir-puertas-105',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '105',
    type: 'SCENARIO',
    questionText:
      'Cuando parqueas tu carro junto a la acera y vas a abrir la puerta, ¿qué debes revisar antes?',
    options: [
      { id: 'a', text: 'Cerciorarte por el espejo de que no se aproxime ningún motociclista, ciclista o peatón' },
      { id: 'b', text: 'Abrirla rápidamente para que los carros frenen' },
      { id: 'c', text: 'Solo revisar si vienen camiones grandes' },
      { id: 'd', text: 'No aplica a los pasajeros traseros' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 105 del Reglamento 273-98 obliga a conductor y pasajeros a verificar que abrir la puerta no represente peligro para ciclistas, motociclistas o peatones.',
    applicableLicenses: ['C', 'B', 'A'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex25-rebase-moto-carril',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '93',
    type: 'SCENARIO',
    questionText:
      'Conduces motocicleta (Licencia M) en una carretera de doble sentido con línea amarilla continua al centro. ¿Puedes rebasar al camión que va adelante?',
    options: [
      { id: 'a', text: 'No, está prohibido rebasar sobre línea continua o sin visibilidad suficiente' },
      { id: 'b', text: 'Sí, porque la moto cabe en el mismo carril' },
      { id: 'c', text: 'Sí, rebasando por la derecha en el hombro' },
      { id: 'd', text: 'Sí, si aceleras a más de 100 km/h' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 93 del Reglamento 273-98 aplica por igual a motocicletas y prohíbe rebasar sobre línea continua o por la derecha.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex26-velocidad-urbana-secundaria',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '110',
    type: 'CLOZE',
    imageUrl: '/assets/exercises/signal_velocidad_40.svg',
    questionText:
      'En vías urbanas secundarias (calles residenciales o de barrio), la velocidad máxima permitida es de ___ km/h.',
    options: [
      { id: 'a', text: '40' },
      { id: 'b', text: '70' },
      { id: 'c', text: '80' },
      { id: 'd', text: '90' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 110 del Reglamento 273-98 establece 40 km/h en vías urbanas secundarias y 60 km/h en principales.',
    applicableLicenses: ['C', 'M', 'B', 'A', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex27-estacionar-hidrante-fuego',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '154',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Puedes estacionar tu carro frente a un hidrante de bomberos si no hay línea amarilla pintada en el bordillo.',
    options: [
      { id: 'a', text: 'Falso — El Art. 154 prohíbe expresamente estacionar frente a hidrantes y garajes' },
      { id: 'b', text: 'Verdadero — Sin pintura amarilla siempre es parqueo libre' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 154 prohíbe estacionar frente a hidrantes, garajes, rampas, aceras, pasos peatonales y esquinas aunque no haya pintura.',
    applicableLicenses: ['C', 'B', 'A', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm3-ex28-direccionales-moto',
    moduleSlug: 'limites-velocidad-maniobras',
    articleSourceCode: 'AG-273-98',
    articleNumber: '96',
    type: 'SCENARIO',
    questionText:
      'Si manejas moto y una de tus luces direccionales traseras dejó de funcionar en el camino, ¿cómo puedes avisar tus giros mientras la reparas?',
    options: [
      { id: 'a', text: 'Anunciar el giro con señales manuales reglamentarias mientras reparas la luz' },
      { id: 'b', text: 'Girar sin hacer ningún aviso' },
      { id: 'c', text: 'Pitar tres veces antes de cruzar' },
      { id: 'd', text: 'Encender la luz alta intermitente' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 96 del Reglamento 273-98 indica que las maniobras deben anunciarse con direccionales o, en su defecto, con señales manuales reglamentarias.',
    applicableLicenses: ['M'],
    difficulty: 2,
  },
];

