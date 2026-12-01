import type { SeedExercise } from '../seed-types.js';

export const MODULE_4_EXERCISES: SeedExercise[] = [
  // --- Existentes (conservando slugs) ---
  {
    slug: 'm4-ex1-casco-y-chaleco',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '48 Bis',
    type: 'CLOZE',
    imageUrl: '/assets/exercises/m4_moto_casco.jpg',
    questionText:
      'El conductor y el acompañante de motocicleta están obligados a portar casco protector debidamente abrochado y ___ visible.',
    questionVariants: [
      'Además del casco certificado abrochado, quien maneja moto y su acompañante deben usar ___ .',
      'Para ser visibles de noche o con neblina, los motociclistas están obligados a llevar casco y ___ .',
    ],
    options: [
      { id: 'a', text: 'chaleco o prenda con material reflectivo' },
      { id: 'b', text: 'guantes de cuero obligatorios' },
      { id: 'c', text: 'rodilleras metálicas' },
      { id: 'd', text: 'lentes oscuros de sol' },
    ],
    distractorPool: [
      { id: 'd1', text: 'guantes de cuero obligatorios' },
      { id: 'd2', text: 'rodilleras metálicas' },
      { id: 'd3', text: 'lentes oscuros de sol' },
      { id: 'd4', text: 'botas con punta de acero' },
      { id: 'd5', text: 'cinturón de seguridad' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 48 Bis del Reglamento de Tránsito (AG 273-98) obliga tanto al piloto como al pasajero a usar casco abrochado y chaleco o prenda reflectiva visible.',
    applicableLicenses: ['M', 'A', 'B', 'C', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex2-zigzaguear-moto',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '49',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: En moto puedes meterte y zigzaguear entre las filas de carros cuando hay tráfico lento.',
    options: [
      { id: 'a', text: 'Falso — Deben ocupar su carril y está prohibido zigzaguear' },
      { id: 'b', text: 'Verdadero — Pueden pasar entre carros si van despacio' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 49 del Reglamento 273-98 establece que las motos deben circular en su carril con la luz delantera encendida y prohíbe zigzaguear entre filas o subir a aceras.',
    applicableLicenses: ['M', 'C'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex3-multa-sin-casco',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '184.4',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Cuánto es la multa por manejar moto sin casco protector según el Artículo 184 numeral 4?',
    questionVariants: [
      'Si un agente detiene a un motociclista o a su pasajero sin casco abrochado, ¿qué multa le corresponde?',
      '¿Cuál es el monto de la multa vigente en Guatemala por circular en motocicleta sin casco protector?',
    ],
    options: [
      { id: 'a', text: 'Q500.00' },
      { id: 'b', text: 'Q100.00' },
      { id: 'c', text: 'Q200.00' },
      { id: 'd', text: 'Q300.00' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Q100.00' },
      { id: 'd2', text: 'Q200.00' },
      { id: 'd3', text: 'Q300.00' },
      { id: 'd4', text: 'Q400.00' },
      { id: 'd5', text: 'Q1,000.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 184.4 del Reglamento 273-98 sanciona con multa de Q500.00 al conductor o acompañante de motocicleta que circule sin casco debidamente colocado y abrochado.',
    applicableLicenses: ['M', 'A', 'B', 'C', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex4-luz-moto-dia',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '49',
    type: 'SCENARIO',
    questionText:
      'Si manejas tu moto a mediodía con sol despejado, ¿debes llevar encendida la luz delantera?',
    questionVariants: [
      'A las 11 de la mañana con día soleado, ¿es obligatorio que una motocicleta lleve prendido su foco delantero?',
      'Para que los carros puedan verte mejor por los retrovisores durante el día, ¿qué exige la ley sobre la luz de tu moto?',
    ],
    options: [
      { id: 'a', text: 'Sí, la luz delantera de la motocicleta debe ir encendida de forma permanente' },
      { id: 'b', text: 'No, solo es obligatoria después de las 6:00 p.m.' },
      { id: 'c', text: 'Solo cuando llueve o hay neblina' },
      { id: 'd', text: 'Únicamente en carreteras fuera de la ciudad' },
    ],
    distractorPool: [
      { id: 'd1', text: 'No, solo es obligatoria después de las 6:00 p.m.' },
      { id: 'd2', text: 'Solo cuando llueve o hay neblina' },
      { id: 'd3', text: 'Únicamente en carreteras fuera de la ciudad' },
      { id: 'd4', text: 'No, para ahorrar la batería de la moto' },
      { id: 'd5', text: 'Solo en motos mayores de 250 cc' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 49 del Reglamento 273-98 obliga a las motocicletas a circular con la luz delantera encendida de forma permanente para aumentar su visibilidad.',
    applicableLicenses: ['M'],
    difficulty: 2,
  },
  {
    slug: 'm4-ex5-sujecion-carga',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '26',
    type: 'SCENARIO',
    questionText:
      'Conduces un camión de carga transportando arena o material suelto. ¿Qué exige el Reglamento de Tránsito?',
    questionVariants: [
      'Si llevas piedrín, arena o mercadería en un camión abierto, ¿cómo debes transportarla según el Art. 26?',
      'Antes de salir a carretera con un camión de volteo o plataforma cargada, ¿qué medidas de seguridad exige la ley?',
    ],
    options: [
      { id: 'a', text: 'Asegurar y cubrir la carga para evitar derrames, y portar cintas reflectivas' },
      { id: 'b', text: 'Circular únicamente por el carril izquierdo' },
      { id: 'c', text: 'No cubrir la carga si el trayecto es corto' },
      { id: 'd', text: 'Retirar las cintas reflectivas laterales' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Circular únicamente por el carril izquierdo' },
      { id: 'd2', text: 'No cubrir la carga si el trayecto es corto' },
      { id: 'd3', text: 'Retirar las cintas reflectivas laterales' },
      { id: 'd4', text: 'Llevar ayudantes sentados sobre la carga' },
      { id: 'd5', text: 'Apagar las luces traseras durante el día' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 26 del Reglamento 273-98 obliga a asegurar y cubrir la carga para evitar caídas o derrames, respetar pesos/dimensiones y portar cintas reflectivas.',
    applicableLicenses: ['A', 'B', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex6-ocupantes-moto',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '49',
    type: 'CLOZE',
    questionText:
      'Está prohibido transportar en una motocicleta más personas de las autorizadas en ___ .',
    questionVariants: [
      'La cantidad máxima de pasajeros que puedes llevar legalmente en una motocicleta está indicada en ___ .',
      'Si quieres saber cuántas plazas están permitidas en tu moto, debes revisar ___ .',
    ],
    options: [
      { id: 'a', text: 'la tarjeta de circulación' },
      { id: 'b', text: 'el boleto de ornato' },
      { id: 'c', text: 'el DPI del conductor' },
      { id: 'd', text: 'la factura del casco' },
    ],
    distractorPool: [
      { id: 'd1', text: 'el boleto de ornato' },
      { id: 'd2', text: 'el DPI del conductor' },
      { id: 'd3', text: 'la factura del casco' },
      { id: 'd4', text: 'el manual de usuario de la moto' },
      { id: 'd5', text: 'la licencia de conducir' },
    ],
    correctOptionId: 'a',
    explanation:
      'Conforme al Art. 49 del Reglamento 273-98, no se debe exceder el número de ocupantes indicado en la tarjeta de circulación.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex7-moto-acera',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '49',
    type: 'SCENARIO',
    questionText:
      'Si hay mucho tráfico y otros motociclistas se suben a la banqueta para avanzar, ¿qué dice el Reglamento?',
    questionVariants: [
      'En una calle congestionada, ¿puedes subir tu motocicleta a la acera para esquivar la cola de carros?',
      '¿Qué establece el Artículo 49 cuando un motociclista circula sobre la acera peatonal?',
    ],
    options: [
      { id: 'a', text: 'Está prohibido circular sobre aceras; debes permanecer en tu carril' },
      { id: 'b', text: 'Se permite subir a la acera si no hay peatones a la vista' },
      { id: 'c', text: 'Está permitido circular en acera a menos de 15 km/h' },
      { id: 'd', text: 'Solo se prohíbe en zonas escolares' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Se permite subir a la acera si no hay peatones a la vista' },
      { id: 'd2', text: 'Está permitido manejar en acera a menos de 15 km/h' },
      { id: 'd3', text: 'Solo se prohíbe en zonas escolares' },
      { id: 'd4', text: 'Puedes hacerlo si llevas las intermitentes puestas' },
      { id: 'd5', text: 'Está permitido solo para repartidores' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 49 del Reglamento 273-98 prohíbe expresamente a las motocicletas circular sobre aceras y zigzaguear entre filas de vehículos.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex8-moto-chaleco-noche',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '48 Bis',
    type: 'MYTH_BUSTER',
    imageUrl: '/assets/exercises/m4_moto_casco.jpg',
    questionText:
      'Mito o realidad: En motocicleta, solo el piloto debe usar casco y chaleco reflectivo; el acompañante no está obligado.',
    options: [
      { id: 'a', text: 'Falso — Tanto el conductor como el acompañante están obligados' },
      { id: 'b', text: 'Verdadero — El acompañante solo usa casco en carretera' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 48 Bis del Reglamento 273-98 exige casco protector debidamente abrochado y prenda reflectiva visible tanto para el conductor como para el acompañante.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex9-carga-cintas-reflectivas',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '26',
    type: 'CLOZE',
    questionText:
      'Los vehículos de transporte de carga deben respetar los límites de peso y dimensiones autorizados y portar ___ laterales y traseras.',
    questionVariants: [
      'Para ser visibles de noche en carretera, los camiones y furgones de carga deben llevar ___ a los lados y atrás.',
      'El Artículo 26 exige que todo vehículo de carga respete su peso máximo y lleve ___ laterales y traseras.',
    ],
    options: [
      { id: 'a', text: 'cintas reflectivas' },
      { id: 'b', text: 'luces estroboscópicas de policía' },
      { id: 'c', text: 'banderines de colores' },
      { id: 'd', text: 'bocinas neumáticas adicionales' },
    ],
    distractorPool: [
      { id: 'd1', text: 'luces estroboscópicas de policía' },
      { id: 'd2', text: 'banderines de colores' },
      { id: 'd3', text: 'bocinas neumáticas adicionales' },
      { id: 'd4', text: 'lonas de color negro mate' },
      { id: 'd5', text: 'llantas de repuesto dobles' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 26 del Reglamento 273-98 exige que el transporte de carga lleve la mercancía asegurada/cubierta y porte cintas reflectivas laterales y traseras.',
    applicableLicenses: ['A', 'B', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex10-velocidad-buses-carretera',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '111',
    type: 'SCENARIO',
    questionText:
      'Conduces un autobús extraurbano o camión pesado (Licencia A) en carretera abierta. ¿Cuál es tu rango máximo de velocidad según el Art. 111?',
    questionVariants: [
      'Si manejas un bus de pasajeros o un cabezal en autopista, ¿cuál es la velocidad máxima permitida para transporte pesado?',
      'A diferencia de los carros particulares, ¿qué límite máximo de velocidad aplica a buses extraurbanos y camiones en carretera?',
    ],
    options: [
      { id: 'a', text: 'De 60 a 70 km/h según la señalización del tramo' },
      { id: 'b', text: 'De 90 a 110 km/h igual que los automóviles' },
      { id: 'c', text: 'Hasta 100 km/h en bajadas' },
      { id: 'd', text: 'Máximo 30 km/h en todo el trayecto' },
    ],
    distractorPool: [
      { id: 'd1', text: 'De 90 a 110 km/h igual que los automóviles' },
      { id: 'd2', text: 'Hasta 100 km/h en bajadas' },
      { id: 'd3', text: 'Máximo 30 km/h en todo el trayecto' },
      { id: 'd4', text: 'Hasta 120 km/h en rectas' },
      { id: 'd5', text: 'Máximo 40 km/h' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 111 del Reglamento 273-98 limita a 60–70 km/h la velocidad máxima de autobuses extraurbanos y vehículos de transporte pesado en carretera.',
    applicableLicenses: ['A', 'B'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex11-maquinaria-cintas-reflectivas',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '26',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: La maquinaria industrial o agrícola (Licencia E) y camiones de carga liviana (Licencia B) pueden circular sin cintas reflectivas si tienen luces traseras.',
    options: [
      { id: 'a', text: 'Falso — Deben portar cintas reflectivas laterales y traseras visibles' },
      { id: 'b', text: 'Verdadero — Las luces reemplazan las cintas' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 26 del Reglamento 273-98 exige cintas reflectivas laterales y traseras para garantizar visibilidad nocturna y lateral.',
    applicableLicenses: ['E', 'B', 'A'],
    difficulty: 2,
  },

  // --- Nuevos ejercicios Módulo 4: Especialidades M, A/B, E (17 ejercicios) ---
  {
    slug: 'm4-ex12-moto-casco-abrochado',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '48 Bis',
    type: 'MYTH_BUSTER',
    imageUrl: '/assets/exercises/m4_moto_casco.jpg',
    questionText:
      'Mito o realidad: Llevar el casco puesto en la cabeza sin abrochar la correa (o en el codo) cumple con el Art. 48 Bis.',
    options: [
      { id: 'a', text: 'Falso — El casco debe ir debidamente colocado y abrochado en la cabeza' },
      { id: 'b', text: 'Verdadero — Basta con portarlo en la moto' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 48 Bis y Art. 184.4 sancionan llevar el casco sin abrochar o fuera de lugar, pues en una caída sale despedido.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex13-moto-tres-pasajeros',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '49',
    type: 'SCENARIO',
    questionText:
      'Si tu moto es para 2 personas en la tarjeta de circulación, ¿puedes llevar a un adulto atrás y a un niño adelante en el tanque?',
    options: [
      { id: 'a', text: 'No, supera el límite autorizado y pone en riesgo al menor y al conductor' },
      { id: 'b', text: 'Sí, porque los niños no cuentan como pasajero' },
      { id: 'c', text: 'Sí, si viajas a menos de 30 km/h' },
      { id: 'd', text: 'Sí, dentro de colonias residenciales' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 49 del Reglamento 273-98 prohíbe transportar en motocicleta más personas de las autorizadas en la tarjeta de circulación.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex14-moto-bandas-reflectivas',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '48 Bis',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo del Reglamento de Tránsito obliga al piloto y acompañante de motocicleta a usar prenda o chaleco reflectivo visible?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 48 Bis' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 180' },
      { id: 'c', text: 'Ley 132-96 · Art. 2' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 99' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 48 Bis del Reglamento 273-98 regula el uso obligatorio de casco y chaleco o prenda reflectiva en motocicletas.',
    applicableLicenses: ['M'],
    difficulty: 2,
  },
  {
    slug: 'm4-ex15-moto-espejos-retrovisores',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '24',
    type: 'SCENARIO',
    questionText:
      'Si le quitas los dos espejos retrovisores a tu moto por estética, ¿estás incumpliendo alguna regla?',
    options: [
      { id: 'a', text: 'Sí, el Art. 24 exige espejos retrovisores en buen estado para visibilidad trasera' },
      { id: 'b', text: 'No, los espejos solo son obligatorios en automóviles' },
      { id: 'c', text: 'Solo si manejas de noche' },
      { id: 'd', text: 'No, basta con girar la cabeza' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 24 del Reglamento 273-98 obliga a todo vehículo automotor (incluidas motocicletas) a contar con espejos retrovisores.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex16-moto-frenos-independientes',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '16',
    type: 'SCENARIO',
    questionText:
      'El freno delantero de tu motocicleta está desconectado y solo usas el freno trasero. ¿Es seguro y legal circular así?',
    options: [
      { id: 'a', text: 'No, el Art. 16 exige que todo el sistema de frenos esté en buen estado mecánico' },
      { id: 'b', text: 'Sí, con un solo freno es suficiente en ciudad' },
      { id: 'c', text: 'Sí, si bajas los pies para frenar' },
      { id: 'd', text: 'Solo en motos de menos de 125 cc' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 16 de la Ley de Tránsito obliga a mantener los sistemas de frenos en perfecto estado de funcionamiento.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex17-moto-filtrar-entre-carriles',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '49',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo obliga a las motocicletas a ocupar su carril, mantener luz encendida y prohíbe zigzaguear entre filas de vehículos?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 49' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 154' },
      { id: 'c', text: 'Ley 132-96 · Art. 30' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 181' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 49 del Reglamento 273-98 establece las normas de circulación específicas para motocicletas.',
    applicableLicenses: ['M'],
    difficulty: 2,
  },
  {
    slug: 'm4-ex18-pesado-carril-derecho',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '78',
    type: 'SCENARIO',
    questionText:
      'Conduces un tráiler o autobús extraurbano (Licencia A) en una carretera de dos carriles por sentido. ¿Por qué carril debes circular normalmente?',
    questionVariants: [
      'Cuando manejas un bus o camión de carga en una vía de varios carriles, ¿qué carril te corresponde usar todo el tiempo?',
      '¿Cuál es el carril obligatorio para vehículos de transporte pesado cuando no están rebasando?',
    ],
    options: [
      { id: 'a', text: 'Por el carril derecho, usando el izquierdo únicamente para adelantar con seguridad' },
      { id: 'b', text: 'Por el carril izquierdo de forma permanente' },
      { id: 'c', text: 'Por el centro ocupando ambos carriles' },
      { id: 'd', text: 'Por el hombro de terracería' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Por el carril izquierdo de forma permanente' },
      { id: 'd2', text: 'Por el centro ocupando ambos carriles' },
      { id: 'd3', text: 'Por el hombro de terracería' },
      { id: 'd4', text: 'Por cualquier carril si vas a más de 60 km/h' },
      { id: 'd5', text: 'Por el carril izquierdo cuando vas vacío' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 78 del Reglamento 273-98 ordena circular por el carril derecho, especialmente obligatorio para transporte pesado y buses.',
    applicableLicenses: ['A', 'B'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex19-pesado-seguro-obligatorio',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '30',
    type: 'CLOZE',
    questionText:
      'Según el Artículo 30 de la Ley de Tránsito, todo autobús colectivo, transporte escolar y transporte de carga debe contar con ___ vigente.',
    options: [
      { id: 'a', text: 'seguro obligatorio de responsabilidad civil' },
      { id: 'b', text: 'licencia Tipo C únicamente' },
      { id: 'c', text: 'vidrios completamente polarizados' },
      { id: 'd', text: 'permiso de taxi urbano' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 30 del Decreto 132-96 exige seguro obligatorio vigente para transporte colectivo, escolar y de carga.',
    applicableLicenses: ['A', 'B'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex20-pesado-pasajeros-palangana',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '26',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: En camiones de carga (Licencia A/B) es seguro y permitido transportar trabajadores sentados encima de la carga suelta.',
    options: [
      { id: 'a', text: 'Falso — La carga debe ir asegurada/cubierta y no se debe exponer a personas sobre ella' },
      { id: 'b', text: 'Verdadero — Pueden ir arriba si sostienen la lona' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 26 del Reglamento 273-98 y Art. 13 del Decreto 132-96 obligan a asegurar la carga y proteger la integridad de los ocupantes.',
    applicableLicenses: ['A', 'B'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex21-pesado-distancia-frenado',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '82',
    type: 'SCENARIO',
    questionText:
      'Conduces un camión cargado de 15 toneladas (Licencia A). ¿Por qué debes mantener mayor distancia de seguimiento que un automóvil?',
    options: [
      { id: 'a', text: 'Porque a mayor masa y carga, la distancia de frenado requerida es mucho mayor' },
      { id: 'b', text: 'Porque los camiones frenan en menos metros que una moto' },
      { id: 'c', text: 'Para ahorrar combustible al acelerar' },
      { id: 'd', text: 'Solo aplica cuando llueve' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 82 exige adaptar la distancia de seguridad para detenerse sin colisionar según peso, carga y velocidad.',
    applicableLicenses: ['A', 'B', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex22-carga-liviana-sobrepeso',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '26',
    type: 'SCENARIO',
    questionText:
      'Operas un camión de carga liviana (Licencia B) y te piden cargar el doble del peso permitido en la tarjeta de circulación. ¿Qué debes hacer?',
    options: [
      { id: 'a', text: 'Rechazar el exceso, pues el Art. 26 obliga a respetar los límites de peso y dimensiones' },
      { id: 'b', text: 'Aceptar el viaje si conduces despacio' },
      { id: 'c', text: 'Inflar más las llantas y salir de noche' },
      { id: 'd', text: 'Quitar las cintas reflectivas para pesar menos' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 26 del Reglamento 273-98 prohíbe exceder los límites de peso y dimensiones autorizados porque compromete frenos, estabilidad y puentes.',
    applicableLicenses: ['B', 'A'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex23-pesado-luces-altura',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '53',
    type: 'SCENARIO',
    questionText:
      'Un furgón o camión pesado (Licencia A/B) queda estacionado en el hombro de una carretera de noche por falla mecánica. ¿Qué señalización debe tener?',
    options: [
      { id: 'a', text: 'Luces de posición, reflectores traseros, intermitentes de emergencia y triángulos' },
      { id: 'b', text: 'Ninguna si está fuera del carril' },
      { id: 'c', text: 'Solo una rama de árbol detrás de la llanta' },
      { id: 'd', text: 'Luces altas encendidas hacia el tráfico' },
    ],
    correctOptionId: 'a',
    explanation:
      'Los Arts. 34, 48 y 53 del Reglamento 273-98 exigen intermitentes, luces de posición, reflectores y triángulos reflectivos ante averías.',
    applicableLicenses: ['A', 'B', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm4-ex24-maquinaria-torreta-ambar',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '48',
    type: 'SCENARIO',
    questionText:
      'Trasladas un tractor o retroexcavadora (Licencia E) por un tramo carretero corto. ¿Qué medida de visibilidad es indispensable?',
    questionVariants: [
      'Si mueves maquinaria agrícola o industrial lenta por una vía pública, ¿cómo debes advertir a los demás conductores?',
      'Para trasladar maquinaria pesada con seguridad en carretera, ¿qué equipamiento luminoso y reflectivo debes activar?',
    ],
    options: [
      { id: 'a', text: 'Portar cintas reflectivas, luces encendidas y señalización de advertencia (luz ámbar)' },
      { id: 'b', text: 'Circular sin luces para no gastar batería' },
      { id: 'c', text: 'Circular en sentido contrario para ver los carros' },
      { id: 'd', text: 'Rebasar vehículos livianos en curvas' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Manejar sin luces para ahorrar batería' },
      { id: 'd2', text: 'Ir en sentido contrario para ver los carros de frente' },
      { id: 'd3', text: 'Rebasar carros livianos en curvas' },
      { id: 'd4', text: 'Usar sirena de policía para abrir paso' },
      { id: 'd5', text: 'Quitar las cintas reflectivas laterales' },
    ],
    correctOptionId: 'a',
    explanation:
      'La maquinaria lenta (Licencia E) debe maximizar su visibilidad mediante cintas reflectivas, luces encendidas y señales de precaución (Arts. 26, 45 y 48).',
    applicableLicenses: ['E'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex25-maquinaria-licencia-c-mito',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '14',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Con una licencia Tipo C (particular) puedes operar legalmente una retroexcavadora o tractor agrícola en vía pública.',
    options: [
      { id: 'a', text: 'Falso — El Art. 14 exige licencia Tipo E para maquinaria agrícola e industrial' },
      { id: 'b', text: 'Verdadero — La licencia C autoriza maquinaria menor' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 14 del Decreto 132-96 asigna exclusivamente la licencia Tipo E a maquinaria agrícola e industrial.',
    applicableLicenses: ['E', 'C'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex26-maquinaria-frenos-23',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'AG-273-98',
    articleNumber: '23',
    type: 'SCENARIO',
    questionText:
      'Estacionas maquinaria pesada (Licencia E) en una pendiente leve para realizar trabajos viales. ¿Qué exige el Art. 23?',
    options: [
      { id: 'a', text: 'Asegurar el vehículo con su freno de estacionamiento independiente en buen estado' },
      { id: 'b', text: 'Dejar el motor apagado en neutro sin freno' },
      { id: 'c', text: 'Apoyar la máquina contra otro vehículo' },
      { id: 'd', text: 'No requiere freno de estacionamiento' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 23 del Reglamento 273-98 exige un freno de estacionamiento independiente efectivo en todo vehículo automotor.',
    applicableLicenses: ['E', 'A', 'B'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex27-maquinaria-velocidad-urbana',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '13',
    type: 'SCENARIO',
    questionText:
      'Operas maquinaria industrial (Licencia E) de grandes dimensiones en zona urbana. ¿Qué regla de circulación debes priorizar?',
    options: [
      { id: 'a', text: 'Circular por la derecha, respetar horarios/restricciones y ceder el paso en maniobras' },
      { id: 'b', text: 'Invadir dos carriles a alta velocidad' },
      { id: 'c', text: 'Subir a la acera si hay semáforo en rojo' },
      { id: 'd', text: 'Omitir el uso de luces nocturnas' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 13 del Decreto 132-96 y Art. 78 del Reglamento 273-98 exigen diligencia, precaución y circulación por el carril derecho.',
    applicableLicenses: ['E'],
    difficulty: 1,
  },
  {
    slug: 'm4-ex28-transporte-escolar-seguro',
    moduleSlug: 'motocicletas-transporte-pesado',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '30',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo de la Ley de Tránsito exige seguro obligatorio de responsabilidad civil a buses colectivos, escolares y de carga?',
    options: [
      { id: 'a', text: 'Ley 132-96 · Art. 30' },
      { id: 'b', text: 'Ley 132-96 · Art. 1' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 104' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 50' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 30 de la Ley de Tránsito (Decreto 132-96) impone el seguro obligatorio para transporte colectivo, escolar y de carga.',
    applicableLicenses: ['A', 'B'],
    difficulty: 2,
  },
];

