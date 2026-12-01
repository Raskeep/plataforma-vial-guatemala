import type { SeedExercise } from '../seed-types.js';

export const MODULE_5_EXERCISES: SeedExercise[] = [
  // --- Existentes (conservando slugs) ---
  {
    slug: 'm5-ex1-multa-q200-cinturon',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '181',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Cuánto es la multa por no usar cinturón de seguridad o parquear en lugar prohibido según el Art. 181?',
    questionVariants: [
      'Si un agente te detiene porque tú o tu copiloto no llevan puesto el cinturón de seguridad, ¿de cuánto es la multa?',
      '¿Qué monto establece el Artículo 181 del Reglamento por parquear en lugar prohibido o no portar la tarjeta de circulación?',
    ],
    options: [
      { id: 'a', text: 'Q200.00' },
      { id: 'b', text: 'Q100.00' },
      { id: 'c', text: 'Q400.00' },
      { id: 'd', text: 'Q500.00' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Q100.00' },
      { id: 'd2', text: 'Q400.00' },
      { id: 'd3', text: 'Q500.00' },
      { id: 'd4', text: 'Q300.00' },
      { id: 'd5', text: 'Q1,000.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 181 del Reglamento 273-98 fija multa de Q200.00 por no usar cinturón de seguridad, estacionar en lugar prohibido o no portar tarjeta de circulación.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex2-multa-q300-semaforo',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '182',
    type: 'CLOZE',
    questionText:
      'No respetar la luz roja del semáforo, ignorar una señal de ALTO o conducir con licencia vencida conlleva una multa de ___ .',
    questionVariants: [
      'Si te pasas un semáforo en rojo o haces un giro en U donde está prohibido, la multa según el Art. 182 es de ___ .',
      'Manejar con la licencia vencida o no hacer el alto reglamentario se castiga con una multa de ___ .',
    ],
    options: [
      { id: 'a', text: 'Q300.00' },
      { id: 'b', text: 'Q100.00' },
      { id: 'c', text: 'Q200.00' },
      { id: 'd', text: 'Q1,000.00' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Q100.00' },
      { id: 'd2', text: 'Q200.00' },
      { id: 'd3', text: 'Q1,000.00' },
      { id: 'd4', text: 'Q400.00' },
      { id: 'd5', text: 'Q500.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 182 del Reglamento de Tránsito (AG 273-98) sanciona con Q300.00 pasarse la luz roja, no respetar el ALTO, virar en U prohibido o manejar con licencia vencida.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex3-multa-q400-celular',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '183',
    type: 'SCENARIO',
    questionText:
      'Si manejas hablando por celular con el teléfono en la mano sin manos libres, ¿qué multa te pueden poner?',
    questionVariants: [
      'Vas conduciendo por la Calzada Aguilar Batres y contestas una llamada sosteniendo el teléfono en la oreja. ¿Qué sanción te aplica?',
      'Un agente de tránsito te observa chateando o manipulando el celular mientras manejas en el tráfico. ¿Cuál es la multa correspondiente?',
    ],
    options: [
      { id: 'a', text: 'Multa de Q400.00 (Art. 183)' },
      { id: 'b', text: 'Multa de Q100.00 (Art. 180)' },
      { id: 'c', text: 'Solo llamada de atención verbal' },
      { id: 'd', text: 'Multa de Q5,000.00 (Art. 185)' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Multa de Q100.00 (Art. 180)' },
      { id: 'd2', text: 'Solo llamada de atención verbal' },
      { id: 'd3', text: 'Multa de Q5,000.00 (Art. 185)' },
      { id: 'd4', text: 'Multa de Q200.00 (Art. 181)' },
      { id: 'd5', text: 'Consignación inmediata del vehículo al predio' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 183 del Reglamento 273-98 sanciona con Q400.00 conducir usando celular sin manos libres o circular de noche sin luces encendidas.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm5-ex4-multa-q500-sin-licencia',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '184',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo del Reglamento 273-98 sanciona con Q500.00 exceder límites de velocidad, circular en contra de la vía o manejar sin licencia?',
    questionVariants: [
      'Identifica la norma del Reglamento de Tránsito que fija una multa de Q500.00 por ir a exceso de velocidad, sin placas o en sentido contrario:',
      '¿En qué artículo del Acuerdo Gubernativo 273-98 se establecen las multas de Q500.00 por conducir sin licencia o rebasar el límite de velocidad?',
    ],
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 184' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 180' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 181' },
      { id: 'd', text: 'Ley 132-96 · Art. 39' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Reglamento 273-98 · Art. 180' },
      { id: 'd2', text: 'Reglamento 273-98 · Art. 181' },
      { id: 'd3', text: 'Ley 132-96 · Art. 39' },
      { id: 'd4', text: 'Reglamento 273-98 · Art. 182' },
      { id: 'd5', text: 'Reglamento 273-98 · Art. 185' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 184 del Reglamento 273-98 agrupa infracciones graves sancionadas con Q500.00: exceso de velocidad, circular sin placas, en sentido contrario o sin haber obtenido licencia.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm5-ex5-multa-q100-equipo',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '180',
    type: 'SCENARIO',
    questionText:
      'Si en una revisión un agente comprueba que no llevas extintor ni triángulo reflectivo en tu carro, ¿de cuánto es la multa?',
    questionVariants: [
      'En un puesto de control en carretera revisan tu baúl y notan que te falta la llanta de repuesto y el triángulo de seguridad. ¿Qué multa te aplican?',
      '¿Cuál es el monto de la sanción si conduces tu vehículo particular sin portar el equipo básico obligatorio (extintor vigente y triángulos)?',
    ],
    options: [
      { id: 'a', text: 'Multa de Q100.00 según el Art. 180' },
      { id: 'b', text: 'Consignación inmediata al predio' },
      { id: 'c', text: 'Multa de Q500.00 según el Art. 184' },
      { id: 'd', text: 'Suspensión de licencia por 6 meses' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Consignación inmediata al predio' },
      { id: 'd2', text: 'Multa de Q500.00 según el Art. 184' },
      { id: 'd3', text: 'Suspensión de licencia por 6 meses' },
      { id: 'd4', text: 'Multa de Q300.00 según el Art. 182' },
      { id: 'd5', text: 'Retención de la tarjeta de circulación' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 180 del Reglamento 273-98 establece multa de Q100.00 por no portar equipo básico como llanta de repuesto, triángulo reflectivo o extintor vigente.',
    applicableLicenses: ['A', 'B', 'C', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex6-cepo-municipal',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'MUN-GUA',
    articleNumber: '12',
    type: 'SCENARIO',
    imageUrl: '/assets/exercises/m5_cepo_multa.jpg',
    questionText:
      'Si dejaste tu carro parqueado sobre una banqueta o línea amarilla en la Ciudad de Guatemala y EMETRA le puso cepo, ¿qué debes hacer?',
    questionVariants: [
      'Estacionaste frente a un hidrante o en zona prohibida en Zona 10 y al regresar encuentras un cepo municipal en tu llanta. ¿Cuál es el procedimiento correcto?',
      'Si la PMT inmoviliza tu vehículo con cepo por mal estacionamiento, ¿cómo se libera legalmente el carro?',
    ],
    options: [
      { id: 'a', text: 'Pagar la multa municipal (Q500.00) para que la autoridad retire el cepo' },
      { id: 'b', text: 'Cortar el cepo por cuenta propia y retirarte' },
      { id: 'c', text: 'Esperar 24 horas para que se desbloquee solo' },
      { id: 'd', text: 'Circular lentamente con el cepo puesto' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Cortar el cepo por cuenta propia y retirarte' },
      { id: 'd2', text: 'Esperar 24 horas para que se desbloquee solo' },
      { id: 'd3', text: 'Circular lentamente con el cepo puesto' },
      { id: 'd4', text: 'Cambiar la llanta por la de repuesto y llevarte el cepo' },
      { id: 'd5', text: 'Firmar una declaración jurada en el lugar sin pagar multa' },
    ],
    correctOptionId: 'a',
    explanation:
      'Según la disposición municipal de EMETRA (Art. 12), los vehículos mal estacionados pueden ser inmovilizados con cepo y su retiro requiere pagar la multa correspondiente.',
    applicableLicenses: ['A', 'B', 'C', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex7-retencion-consignacion',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '33',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Un agente de tránsito nunca puede mandar tu carro al predio ni retenerte la licencia.',
    options: [
      { id: 'a', text: 'Falso — El Art. 33 de la Ley 132-96 lo autoriza en casos específicos' },
      { id: 'b', text: 'Verdadero — Solo pueden emitir boletas de multa' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 33 de la Ley de Tránsito (Decreto 132-96) faculta a la autoridad para retener documentos o consignar el vehículo si se maneja ebrio, sin licencia o con placas alteradas.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm5-ex8-multa-luces-apagadas',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '183',
    type: 'CLOZE',
    questionText:
      'Circular en horario nocturno sin las luces encendidas conlleva una multa de ___ según el Artículo 183 del Reglamento de Tránsito.',
    questionVariants: [
      'Si manejas de noche con los faros apagados, el Art. 183 establece una sanción económica de ___ .',
      'De acuerdo con el Artículo 183 del Reglamento 273-98, transitar sin luces encendidas en horario nocturno se multa con ___ .',
    ],
    options: [
      { id: 'a', text: 'Q400.00' },
      { id: 'b', text: 'Q100.00' },
      { id: 'c', text: 'Q200.00' },
      { id: 'd', text: 'Q300.00' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Q100.00' },
      { id: 'd2', text: 'Q200.00' },
      { id: 'd3', text: 'Q300.00' },
      { id: 'd4', text: 'Q500.00' },
      { id: 'd5', text: 'Q1,000.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 183 del Reglamento 273-98 sanciona con Q400.00 tanto conducir usando celular sin manos libres como circular de noche sin luces encendidas.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex9-multa-contra-via',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '184',
    type: 'SCENARIO',
    questionText:
      'Si por no dar la vuelta a la cuadra te metes media cuadra en contra de la vía, ¿qué multa te aplica?',
    questionVariants: [
      'Para ahorrarte tráfico en una calle de un solo sentido en Zona 1, decides avanzar en sentido contrario unos metros. ¿Qué sanción establece el Reglamento?',
      'Un piloto ingresa en contra de la vía en un callejón señalizado. ¿De cuánto es la multa que impone el Art. 184?',
    ],
    options: [
      { id: 'a', text: 'Multa de Q500.00 según el Art. 184' },
      { id: 'b', text: 'Multa de Q100.00 según el Art. 180' },
      { id: 'c', text: 'Multa de Q200.00 según el Art. 181' },
      { id: 'd', text: 'Ninguna si vas con luces intermitentes' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Multa de Q100.00 según el Art. 180' },
      { id: 'd2', text: 'Multa de Q200.00 según el Art. 181' },
      { id: 'd3', text: 'Ninguna si vas con luces intermitentes' },
      { id: 'd4', text: 'Multa de Q300.00 según el Art. 182' },
      { id: 'd5', text: 'Multa de Q400.00 según el Art. 183' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 184 del Reglamento 273-98 sanciona con Q500.00 circular en sentido contrario, exceder la velocidad, circular sin placas o sin licencia.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex10-cinturon-acompanante',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '181',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: En un automóvil particular (Licencia C) o vehículo liviano (Licencia B), solo el piloto está obligado a usar cinturón de seguridad; el copiloto no genera multa.',
    options: [
      { id: 'a', text: 'Falso — El Art. 181 sanciona con Q200.00 si el conductor o acompañantes delanteros no lo usan' },
      { id: 'b', text: 'Verdadero — Solo aplica al conductor' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 181 del Reglamento 273-98 impone multa de Q200.00 cuando el conductor o los acompañantes en asientos delanteros no utilizan cinturón de seguridad.',
    applicableLicenses: ['C', 'B', 'A', 'E'],
    difficulty: 1,
  },

  // --- Nuevos ejercicios Módulo 5 (17 ejercicios) ---
  {
    slug: 'm5-ex11-tipos-sanciones-32',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '32',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo de la Ley de Tránsito enumera las sanciones administrativas (amonestación, multa, retención, consignación y suspensión de licencia)?',
    options: [
      { id: 'a', text: 'Ley 132-96 · Art. 32' },
      { id: 'b', text: 'Ley 132-96 · Art. 1' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 56' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 110' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 32 de la Ley de Tránsito (Decreto 132-96) clasifica los tipos de sanciones administrativas.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm5-ex12-destino-multas-34',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '34',
    type: 'CLOZE',
    questionText:
      'Según el Artículo 34 de la Ley de Tránsito, los ingresos por multas deben destinarse a educación vial, ___ , infraestructura y equipamiento de control.',
    options: [
      { id: 'a', text: 'señalización' },
      { id: 'b', text: 'campañas políticas' },
      { id: 'c', text: 'subsidio de combustible privado' },
      { id: 'd', text: 'eventos deportivos' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 34 del Decreto 132-96 ordena invertir los ingresos por multas en educación vial, señalización e infraestructura.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm5-ex13-impugnacion-boleta-35',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '35',
    type: 'SCENARIO',
    questionText:
      'Recibes una boleta de multa con un error evidente de placa o lugar donde nunca estuviste. ¿Qué derecho te otorga el Art. 35?',
    questionVariants: [
      'Consultas en línea tus multas y aparece una remisión en un municipio que no has visitado y con foto de otro carro. ¿Qué puedes hacer según el Art. 35?',
      'Si consideras que una multa de tránsito fue impuesta por error o injustamente, ¿qué recurso te garantiza la Ley 132-96?',
    ],
    options: [
      { id: 'a', text: 'Impugnar formalmente la boleta ante la autoridad administrativa competente dentro del plazo legal' },
      { id: 'b', text: 'Romper la boleta para anularla automáticamente' },
      { id: 'c', text: 'No existe ningún mecanismo de impugnación' },
      { id: 'd', text: 'Cambiar las placas del vehículo' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Romper la boleta para anularla automáticamente' },
      { id: 'd2', text: 'No existe ningún mecanismo de impugnación' },
      { id: 'd3', text: 'Cambiar las placas del vehículo' },
      { id: 'd4', text: 'Ignorar la multa hasta que prescriba en 30 días' },
      { id: 'd5', text: 'Pagar primero y demandar al agente penalmente' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 35 de la Ley de Tránsito garantiza el derecho de impugnación ante la autoridad administrativa competente.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex14-boleta-sin-firma-mito',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '175',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Si te niegas a firmar la boleta de remisión o la multa fue captada sin detenerte, la multa queda anulada automáticamente.',
    options: [
      { id: 'a', text: 'Falso — La validez depende de los datos del Art. 175 (lugar, fecha, placa, artículo), no de tu firma' },
      { id: 'b', text: 'Verdadero — Sin firma del piloto la multa no existe' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 175 del Reglamento 273-98 establece los requisitos de la boleta de remisión; negarse a firmar no anula la infracción.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex15-retencion-dpi-mito',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '176',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: En un operativo el agente puede retenerte el DPI como garantía por una multa de parqueo.',
    options: [
      { id: 'a', text: 'Falso — El Art. 176 regula la retención temporal de la licencia en casos graves, nunca del DPI' },
      { id: 'b', text: 'Verdadero — Pueden quedarse con tu DPI hasta que pagues' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 176 autoriza únicamente retener la licencia (con comprobante temporal) en causales específicas como ebriedad o multas acumuladas impagas, jamás el DPI.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex16-retencion-tarjeta-177',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '177',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo autoriza la retención de la tarjeta de circulación por fallas mecánicas graves, alteración de datos o falta de calcomanía?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 177' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 50' },
      { id: 'c', text: 'Ley 132-96 · Art. 14' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 24' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 177 del Reglamento 273-98 regula la retención de la tarjeta de circulación en esas causales.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm5-ex17-grua-predio-178',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '178',
    type: 'SCENARIO',
    imageUrl: '/assets/exercises/m5_cepo_multa.jpg',
    questionText:
      'Un vehículo fue dejado abandonado bloqueando el acceso a una estación de bomberos sin conductor ni responsable presente. ¿Qué procede según el Art. 178?',
    options: [
      { id: 'a', text: 'Traslado del vehículo mediante grúa al predio correspondiente' },
      { id: 'b', text: 'Esperar 7 días hábiles antes de moverlo' },
      { id: 'c', text: 'Dejarlo allí con un cono encima' },
      { id: 'd', text: 'Empujarlo hacia la acera peatonal' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 178 del Reglamento 273-98 autoriza el traslado con grúa al predio cuando el vehículo obstruye la vía o no hay conductor responsable.',
    applicableLicenses: ['C', 'B', 'A', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex18-cepo-reglamento-179',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '179',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo del Reglamento de Tránsito faculta a las municipalidades delegadas a colocar inmovilizadores (cepos)?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 179' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 10' },
      { id: 'c', text: 'Ley 132-96 · Art. 2' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 64' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 179 del Reglamento 273-98 autoriza el uso de cepos inmovilizadores en municipios delegados.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm5-ex19-multa-carreras-184bis',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '184 Bis',
    type: 'CLOZE',
    questionText:
      'Participar en competencias de velocidad no autorizadas (carreras) o evadir un control de tránsito conlleva una multa de ___ según el Art. 184 Bis.',
    options: [
      { id: 'a', text: 'Q1,000.00' },
      { id: 'b', text: 'Q200.00' },
      { id: 'c', text: 'Q300.00' },
      { id: 'd', text: 'Q100.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 184 Bis del Reglamento 273-98 sanciona con Q1,000.00 las carreras clandestinas y la evasión de controles de tránsito.',
    applicableLicenses: ['C', 'M', 'B', 'A'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex20-multa-tarjeta-circulacion-200',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '181',
    type: 'SCENARIO',
    questionText:
      'Si manejas tu carro particular y dejaste la tarjeta de circulación en casa, ¿de cuánto es la multa?',
    options: [
      { id: 'a', text: 'Q200.00' },
      { id: 'b', text: 'Q100.00' },
      { id: 'c', text: 'Q1,000.00' },
      { id: 'd', text: 'Q5,000.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 181 sanciona con Q200.00 circular sin portar la tarjeta de circulación.',
    applicableLicenses: ['C', 'B', 'A', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex21-multa-licencia-vencida-300',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '182',
    type: 'SCENARIO',
    questionText:
      'Tu licencia venció hace 2 meses y aún no la has renovado. Si te detienen conduciendo, ¿qué multa aplica el Art. 182?',
    questionVariants: [
      'En un retén de tránsito entregas tu licencia, pero el agente verifica que expiró hace varias semanas. ¿De cuánto es la multa?',
      '¿Qué sanción económica establece el Art. 182 por manejar un vehículo teniendo la licencia de conducir vencida?',
    ],
    options: [
      { id: 'a', text: 'Q300.00' },
      { id: 'b', text: 'Q100.00' },
      { id: 'c', text: 'Q500.00' },
      { id: 'd', text: 'Ninguna hasta los 6 meses' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Q100.00' },
      { id: 'd2', text: 'Q500.00' },
      { id: 'd3', text: 'Ninguna hasta los 6 meses' },
      { id: 'd4', text: 'Q200.00' },
      { id: 'd5', text: 'Q400.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 182 del Reglamento 273-98 fija multa de Q300.00 por conducir con licencia vencida.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex22-multa-exceso-velocidad-500',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '184',
    type: 'CLOZE',
    questionText:
      'Exceder los límites de velocidad establecidos o circular sin placas de circulación se sanciona con multa de ___ según el Art. 184.',
    options: [
      { id: 'a', text: 'Q500.00' },
      { id: 'b', text: 'Q100.00' },
      { id: 'c', text: 'Q200.00' },
      { id: 'd', text: 'Q300.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 184 del Reglamento 273-98 establece multa de Q500.00 por exceso de velocidad, falta de placas, sentido contrario o carecer de licencia.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex23-moto-sin-placas-500',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '184',
    type: 'SCENARIO',
    questionText:
      'Si acabas de comprar una moto usada y sales a manejar sin la placa trasera puesta, ¿a qué multa te expones?',
    options: [
      { id: 'a', text: 'Multa de Q500.00 (Art. 184) y posible consignación del vehículo (Art. 33)' },
      { id: 'b', text: 'Multa de Q100.00 únicamente' },
      { id: 'c', text: 'Ninguna si llevas la factura en la mochila' },
      { id: 'd', text: 'Solo llamada de atención' },
    ],
    correctOptionId: 'a',
    explanation:
      'Circular sin placas se sanciona con Q500.00 según el Art. 184 y puede motivar retención/consignación conforme al Art. 33 de la Ley 132-96.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex24-moto-semaforo-rojo-300',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '182',
    type: 'SCENARIO',
    questionText:
      'Conduces tu motocicleta (Licencia M) y cruzas una intersección ignorando la luz roja del semáforo porque no venían carros. ¿Qué multa aplica?',
    options: [
      { id: 'a', text: 'Q300.00 según el Art. 182' },
      { id: 'b', text: 'Q100.00 según el Art. 180' },
      { id: 'c', text: 'Ninguna en horario nocturno' },
      { id: 'd', text: 'Q200.00 según el Art. 181' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 182 sanciona con Q300.00 a todo conductor (incluidos motociclistas) que no respete la luz roja o la señal de ALTO.',
    applicableLicenses: ['M', 'C'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex25-pesado-evasion-control',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '184 Bis',
    type: 'SCENARIO',
    questionText:
      'Conduces un camión de carga (Licencia A/B) y aceleras para evadir un puesto de control y pesaje de tránsito. ¿Qué multa específica aplica?',
    options: [
      { id: 'a', text: 'Multa de Q1,000.00 por evadir deliberadamente un control de autoridad (Art. 184 Bis)' },
      { id: 'b', text: 'Multa de Q100.00' },
      { id: 'c', text: 'Multa de Q200.00' },
      { id: 'd', text: 'Ninguna si no llevabas exceso de carga' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 184 Bis sanciona con Q1,000.00 evadir deliberadamente un control de autoridad de tránsito.',
    applicableLicenses: ['A', 'B'],
    difficulty: 2,
  },
  {
    slug: 'm5-ex26-maquinaria-sin-licencia-e',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '184',
    type: 'SCENARIO',
    questionText:
      'Operas maquinaria industrial (Licencia E) en vía pública sin haber obtenido licencia de conducir. ¿Qué multa aplica el Art. 184?',
    options: [
      { id: 'a', text: 'Q500.00 más posible retención/consignación del vehículo' },
      { id: 'b', text: 'Q100.00' },
      { id: 'c', text: 'Q200.00' },
      { id: 'd', text: 'La maquinaria no requiere licencia' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 184 sanciona con Q500.00 circular sin haber obtenido licencia de conducir.',
    applicableLicenses: ['E'],
    difficulty: 1,
  },
  {
    slug: 'm5-ex27-boleta-datos-175',
    moduleSlug: 'infracciones-multas-retenciones',
    articleSourceCode: 'AG-273-98',
    articleNumber: '175',
    type: 'CLOZE',
    questionText:
      'Conforme al Artículo 175, toda boleta de remisión debe hacer constar lugar, fecha, hora, datos del vehículo, monto de la multa y ___ .',
    options: [
      { id: 'a', text: 'el artículo infringido' },
      { id: 'b', text: 'la profesión del conductor' },
      { id: 'c', text: 'el estado civil del propietario' },
      { id: 'd', text: 'el color de la camisa del piloto' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 175 del Reglamento 273-98 exige indicar el artículo infringido y el monto exacto en la boleta de remisión.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
];

