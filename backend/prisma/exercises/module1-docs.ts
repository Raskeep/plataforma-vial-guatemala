import type { SeedExercise } from '../seed-types.js';

export const MODULE_1_EXERCISES: SeedExercise[] = [
  // --- Existentes (conservando slugs) ---
  {
    slug: 'm1-ex1-licencia-particular',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '14',
    type: 'CLOZE',
    questionText:
      'Según el Artículo 14 de la Ley de Tránsito, para conducir automóviles particulares y vehículos livianos de hasta 3.5 toneladas se requiere licencia Tipo ___ .',
    questionVariants: [
      'Si vas a manejar un carro sedán o pickup liviano de uso familiar (hasta 3.5 toneladas), necesitas licencia Tipo ___ .',
      'De acuerdo con la clasificación oficial de Guatemala, los carros particulares hasta 3.5 toneladas se manejan con licencia Tipo ___ .',
    ],
    options: [
      { id: 'a', text: 'C' },
      { id: 'b', text: 'B' },
      { id: 'c', text: 'M' },
      { id: 'd', text: 'A' },
    ],
    distractorPool: [
      { id: 'd1', text: 'B (Carga liviana)' },
      { id: 'd2', text: 'M (Motocicletas)' },
      { id: 'd3', text: 'A (Transporte pesado)' },
      { id: 'd4', text: 'E (Maquinaria)' },
      { id: 'd5', text: 'Permiso escolar' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 14 de la Ley de Tránsito (Decreto 132-96) establece la licencia Tipo C para automóviles particulares y vehículos livianos hasta 3.5 toneladas.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex2-edad-minima-licencia',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '15',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: En Guatemala cualquier persona de 16 años puede tramitar su licencia Tipo C definitiva solo con permiso de sus padres.',
    options: [
      { id: 'a', text: 'Falso — Se requiere haber cumplido 18 años' },
      { id: 'b', text: 'Verdadero — Basta con autorización notarial' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 15 del Decreto 132-96 exige haber cumplido la mayoría de edad (18 años), saber leer y escribir, presentar DPI vigente y aprobar los exámenes teórico y práctico.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex3-documentos-obligatorios',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'AG-273-98',
    articleNumber: '10',
    type: 'SCENARIO',
    imageUrl: '/assets/exercises/m1_operativo_docs.jpg',
    questionText:
      'Si un agente de tránsito te detiene en un operativo de rutina, ¿cuáles son los tres documentos vigentes que debes mostrar?',
    questionVariants: [
      'Cuando la PMT o la PNC te pide documentos en un puesto de control, ¿qué tres papeles del vehículo y conductor debes presentar?',
      'Para manejar en regla por cualquier calle del país, ¿cuáles son los tres documentos obligatorios que siempre debes llevar contigo?',
    ],
    options: [
      { id: 'a', text: 'Licencia de conducir, tarjeta de circulación y calcomanía del año' },
      { id: 'b', text: 'DPI, boleto de ornato y factura de compra del vehículo' },
      { id: 'c', text: 'Solo licencia de conducir y DPI' },
      { id: 'd', text: 'Pasaporte, título de propiedad y póliza de seguro' },
    ],
    distractorPool: [
      { id: 'd1', text: 'DPI, boleto de ornato y factura del vehículo' },
      { id: 'd2', text: 'Únicamente licencia de conducir y DPI' },
      { id: 'd3', text: 'Pasaporte, título de propiedad y póliza de seguro' },
      { id: 'd4', text: 'Licencia, antecedentes policiacos y boleto de ornato' },
      { id: 'd5', text: 'Tarjeta de circulación, DPI y recibo de luz' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 10 del Reglamento de Tránsito (AG 273-98) obliga a portar licencia vigente, tarjeta de circulación y comprobante del pago del impuesto de circulación (calcomanía).',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex4-placas-visibles',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'AG-273-98',
    articleNumber: '19',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo del Reglamento prohíbe poner marcos o cubiertas oscuras que tapen las placas de tu vehículo?',
    questionVariants: [
      'Si alguien coloca un protector polarizado sobre las placas de su carro, ¿qué artículo del Reglamento está infringiendo?',
      '¿En qué artículo se establece la obligación de llevar las placas visibles, limpias e iluminadas de noche?',
    ],
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 19' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 56' },
      { id: 'c', text: 'Ley 132-96 · Art. 40' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 110' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Reglamento 273-98 · Art. 56' },
      { id: 'd2', text: 'Ley 132-96 · Art. 40' },
      { id: 'd3', text: 'Reglamento 273-98 · Art. 110' },
      { id: 'd4', text: 'Reglamento 273-98 · Art. 180' },
      { id: 'd5', text: 'Ley 132-96 · Art. 2' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 19 del Reglamento 273-98 exige que las placas estén colocadas en su lugar, completamente legibles, sin cubiertas que dificulten su lectura e iluminadas de noche.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm1-ex5-licencia-moto',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '14',
    type: 'SCENARIO',
    questionText:
      'Si ya tienes licencia Tipo C para carro particular y te compras una moto, ¿puedes manejarla legalmente con esa misma licencia?',
    questionVariants: [
      'Un amigo con licencia Tipo C pide prestada tu motocicleta para hacer un mandado cercano. ¿Puede manejarla sin licencia Tipo M?',
      'Si manejas una motocicleta de baja cilindrada teniendo únicamente licencia de automóvil Tipo C, ¿estás autorizado por la ley?',
    ],
    options: [
      { id: 'a', text: 'No, necesitas obtener específicamente la licencia Tipo M' },
      { id: 'b', text: 'Sí, la licencia C cubre vehículos de dos ruedas' },
      { id: 'c', text: 'Sí, pero únicamente dentro de la ciudad' },
      { id: 'd', text: 'Solo si la motocicleta es menor a 150 cc' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Sí, la licencia C cubre vehículos de dos ruedas' },
      { id: 'd2', text: 'Sí, pero únicamente en trayectos cortos de ciudad' },
      { id: 'd3', text: 'Solo si la motocicleta es menor a 150 cc' },
      { id: 'd4', text: 'Sí, mientras uses casco y chaleco reflectivo' },
      { id: 'd5', text: 'Únicamente los fines de semana' },
    ],
    correctOptionId: 'a',
    explanation:
      'Conforme al Art. 14 de la Ley de Tránsito (Decreto 132-96), cada clase de licencia habilita vehículos específicos; para motocicletas es obligatorio contar con licencia Tipo M.',
    applicableLicenses: ['C', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex6-licencia-pesado',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '14',
    type: 'CLOZE',
    questionText:
      'Para operar autobuses de pasajeros o camiones de transporte de carga pesado es obligatorio contar con licencia Tipo ___ .',
    options: [
      { id: 'a', text: 'A' },
      { id: 'b', text: 'C' },
      { id: 'c', text: 'M' },
      { id: 'd', text: 'E' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 14 del Decreto 132-96 asigna la licencia Tipo A al transporte de carga pesado y transporte colectivo de pasajeros.',
    applicableLicenses: ['A', 'B', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex7-licencia-maquinaria',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '14',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué tipo de licencia autoriza la conducción de maquinaria agrícola e industrial según el Art. 14 de la Ley de Tránsito?',
    options: [
      { id: 'a', text: 'Licencia Tipo E' },
      { id: 'b', text: 'Licencia Tipo A' },
      { id: 'c', text: 'Licencia Tipo B' },
      { id: 'd', text: 'Licencia Tipo C' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 14 de la Ley de Tránsito (Decreto 132-96) establece la licencia Tipo E exclusivamente para maquinaria agrícola e industrial.',
    applicableLicenses: ['E', 'A', 'B'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex8-licencia-carga-liviana',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '14',
    type: 'CLOZE',
    questionText:
      'La licencia Tipo ___ habilita para conducir vehículos de transporte liviano de carga o pasajeros, como paneles y camiones livianos.',
    options: [
      { id: 'a', text: 'B' },
      { id: 'b', text: 'C' },
      { id: 'c', text: 'M' },
      { id: 'd', text: 'E' },
    ],
    correctOptionId: 'a',
    explanation:
      'Según el Art. 14 del Decreto 132-96, la licencia Tipo B corresponde a vehículos de transporte liviano de carga o pasajeros.',
    applicableLicenses: ['B', 'A', 'C'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex9-calcomania-vigente',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'AG-273-98',
    articleNumber: '10',
    type: 'MYTH_BUSTER',
    imageUrl: '/assets/exercises/m1_operativo_docs.jpg',
    questionText:
      'Mito o realidad: Si ya pagaste el impuesto de circulación en línea, no es necesario portar el comprobante ni la tarjeta de circulación en el vehículo.',
    options: [
      { id: 'a', text: 'Falso — Debes portar licencia, tarjeta de circulación y calcomanía vigente' },
      { id: 'b', text: 'Verdadero — Basta con decir tu número de placa al agente' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 10 del Reglamento 273-98 obliga a portar y exhibir licencia vigente, tarjeta de circulación y el comprobante del impuesto de circulación del año en curso.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },

  // --- Nuevos ejercicios Módulo 1 (18 ejercicios) ---
  {
    slug: 'm1-ex10-objeto-ley-1',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '1',
    type: 'CLOZE',
    questionText:
      'La Ley de Tránsito (Decreto 132-96) regula el paso de vehículos, peatones y animales en las ___ de todo el país.',
    options: [
      { id: 'a', text: 'vías públicas' },
      { id: 'b', text: 'fincas privadas' },
      { id: 'c', text: 'pistas de carreras' },
      { id: 'd', text: 'zonas aduaneras únicamente' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 1 del Decreto 132-96 establece que la ley regula todo lo relativo al tránsito en las vías públicas del territorio nacional.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex11-definicion-conductor',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '2',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo de la Ley de Tránsito define legalmente los términos "vía pública", "vehículo" y "conductor"?',
    options: [
      { id: 'a', text: 'Ley 132-96 · Art. 2' },
      { id: 'b', text: 'Ley 132-96 · Art. 14' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 24' },
      { id: 'd', text: 'Ley 132-96 · Art. 35' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 2 de la Ley de Tránsito (Decreto 132-96) contiene las definiciones legales fundamentales de vía pública, vehículo y conductor.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm1-ex12-autoridad-nacional-pnc',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '3',
    type: 'SCENARIO',
    questionText:
      '¿Qué institución ejerce la autoridad máxima en materia de tránsito a nivel nacional en Guatemala?',
    questionVariants: [
      'A nivel de todo el país, ¿qué dependencia oficial tiene la autoridad máxima para regular el tránsito?',
      'Si hablamos de la autoridad nacional de tránsito en Guatemala, ¿a qué institución le corresponde ese mando?',
    ],
    options: [
      { id: 'a', text: 'El Ministerio de Gobernación por medio del Departamento de Tránsito de la PNC' },
      { id: 'b', text: 'El Ministerio de Comunicaciones únicamente' },
      { id: 'c', text: 'Las asociaciones privadas de transportistas' },
      { id: 'd', text: 'La Superintendencia de Bancos' },
    ],
    distractorPool: [
      { id: 'd1', text: 'El Ministerio de Comunicaciones únicamente' },
      { id: 'd2', text: 'Las asociaciones privadas de transportistas' },
      { id: 'd3', text: 'La Superintendencia de Administración Tributaria (SAT)' },
      { id: 'd4', text: 'El Ministerio de Economía' },
      { id: 'd5', text: 'Las escuelas de manejo autorizadas' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 3 del Decreto 132-96 asigna al Ministerio de Gobernación, a través del Departamento de Tránsito de la PNC, la autoridad máxima nacional.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex13-facultades-depto-transito',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '4',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo faculta al Departamento de Tránsito para emitir licencias, autorizar escuelas de manejo y llevar el registro de infractores?',
    options: [
      { id: 'a', text: 'Ley 132-96 · Art. 4' },
      { id: 'b', text: 'Ley 132-96 · Art. 18' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 31' },
      { id: 'd', text: 'Ley 132-96 · Art. 39' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 4 de la Ley de Tránsito define las competencias operativas del Departamento de Tránsito de la PNC.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm1-ex14-delegacion-pmt',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '8',
    type: 'SCENARIO',
    questionText:
      'Si manejas en un municipio que tiene PMT, ¿un agente municipal tiene autoridad para dirigir el tráfico y poner multas?',
    questionVariants: [
      'En municipios como Guatemala, Mixco o Quetzaltenango, ¿puede la Policía Municipal de Tránsito (PMT) emitir boletas de multa?',
      'Cuando te detiene un agente de la PMT dentro de su municipio, ¿cuenta con respaldo legal para regular el tránsito?',
    ],
    options: [
      { id: 'a', text: 'Sí, porque el Art. 8 permite delegar la administración del tránsito a las municipalidades' },
      { id: 'b', text: 'No, solo la PNC puede emitir boletas de tránsito' },
      { id: 'c', text: 'Únicamente si está acompañado por un juez' },
      { id: 'd', text: 'Solo dentro de parqueos privados' },
    ],
    distractorPool: [
      { id: 'd1', text: 'No, solo la PNC puede emitir boletas de tránsito' },
      { id: 'd2', text: 'Únicamente si está acompañado por un juez' },
      { id: 'd3', text: 'Solo dentro de parqueos privados' },
      { id: 'd4', text: 'Solo pueden dar advertencias verbales' },
      { id: 'd5', text: 'Únicamente en horario nocturno' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 8 de la Ley de Tránsito (Decreto 132-96) faculta la delegación del tránsito en municipalidades que operan mediante su PMT.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex15-estado-mecanico',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '16',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Si tienes tu calcomanía pagada al día, no te pueden multar por manejar sin frenos o con llantas lisas.',
    options: [
      { id: 'a', text: 'Falso — El Art. 16 exige buen estado mecánico en frenos, dirección, luces y llantas' },
      { id: 'b', text: 'Verdadero — El estado mecánico solo se revisa en talleres privados' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 16 del Decreto 132-96 obliga a que todo vehículo esté en buen estado mecánico y no represente peligro para ocupantes ni terceros.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex16-registro-fiscal-sat',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '17',
    type: 'CLOZE',
    questionText:
      'Para manejar legalmente en Guatemala, todo vehículo debe estar inscrito en el ___ , llevar sus placas y tener tarjeta de circulación vigente.',
    options: [
      { id: 'a', text: 'Registro Fiscal de Vehículos' },
      { id: 'b', text: 'Registro Mercantil únicamente' },
      { id: 'c', text: 'Ministerio de Trabajo' },
      { id: 'd', text: 'Registro Nacional de las Personas' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 17 del Decreto 132-96 exige inscripción en el Registro Fiscal de Vehículos, placas asignadas y tarjeta de circulación vigente.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm1-ex17-impuesto-circulacion',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '18',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo de la Ley de Tránsito establece la obligación anual de pagar el impuesto de circulación y portar la calcomanía?',
    options: [
      { id: 'a', text: 'Ley 132-96 · Art. 18' },
      { id: 'b', text: 'Ley 132-96 · Art. 1' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 34' },
      { id: 'd', text: 'Ley 132-96 · Art. 30' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 18 del Decreto 132-96 establece el pago anual del impuesto de circulación y la portación visible del distintivo.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm1-ex18-obligatoriedad-licencia-21',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '21',
    type: 'SCENARIO',
    imageUrl: '/assets/exercises/m1_operativo_docs.jpg',
    questionText:
      'Si aprobaste tu examen práctico hoy en la mañana pero todavía no tienes tu licencia en mano ni digital, ¿puedes salir a manejar?',
    options: [
      { id: 'a', text: 'No, el Art. 21 prohíbe conducir sin haber obtenido la licencia vigente' },
      { id: 'b', text: 'Sí, con el recibo del examen es suficiente' },
      { id: 'c', text: 'Sí, si vas acompañado de alguien con licencia' },
      { id: 'd', text: 'Sí, únicamente de día' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 21 del Decreto 132-96 prohíbe conducir cualquier vehículo automotor sin haber obtenido previamente la licencia vigente correspondiente.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex19-renovacion-solvencia',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '22',
    type: 'SCENARIO',
    questionText:
      'Vas a renovar tu licencia de conducir vencida, pero tienes dos multas de tránsito sin pagar en el sistema. ¿Qué exige el Art. 22?',
    questionVariants: [
      'Si llegas a Maycom a renovar tu licencia y aparecen multas pendientes en tu historial, ¿qué debes hacer primero?',
      'Antes de que te autoricen la renovación de tu licencia de conducir, ¿qué debes resolver si tienes remisiones acumuladas?',
    ],
    options: [
      { id: 'a', text: 'Pagar previamente las multas pendientes para poder renovarla' },
      { id: 'b', text: 'Renovar sin pagar multas y cancelarlas al año siguiente' },
      { id: 'c', text: 'Tramitar una licencia nueva como principiante' },
      { id: 'd', text: 'Las multas prescriben automáticamente al vencer la licencia' },
    ],
    distractorPool: [
      { id: 'd1', text: 'Renovar sin pagar y cancelarlas al año siguiente' },
      { id: 'd2', text: 'Tramitar una licencia nueva como principiante' },
      { id: 'd3', text: 'Las multas se borran automáticamente al vencer la licencia' },
      { id: 'd4', text: 'Pedir prórroga verbal en ventanilla' },
      { id: 'd5', text: 'Solo pagar la mitad si la licencia es Tipo C' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 22 de la Ley de Tránsito exige el pago previo de multas pendientes y el cumplimiento de requisitos para renovar la licencia.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex20-licencia-extranjera',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '23',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Un turista extranjero con licencia vigente de su país jamás puede conducir un vehículo alquilado en Guatemala.',
    options: [
      { id: 'a', text: 'Falso — El Art. 23 permite conducir temporalmente con licencia extranjera vigente' },
      { id: 'b', text: 'Verdadero — Debe sacar licencia guatemalteca el primer día' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 23 del Decreto 132-96 autoriza a extranjeros o residentes en el exterior a conducir temporalmente con su licencia extranjera vigente durante su estadía autorizada.',
    applicableLicenses: ['C', 'M'],
    difficulty: 2,
  },
  {
    slug: 'm1-ex21-frenos-servicio-emergencia',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'AG-273-98',
    articleNumber: '23',
    type: 'CLOZE',
    questionText:
      'Todo carro debe tener frenos principales y un ___ independiente para mantenerlo detenido cuando está parqueado.',
    options: [
      { id: 'a', text: 'freno de estacionamiento (emergencia)' },
      { id: 'b', text: 'paracaídas trasero' },
      { id: 'c', text: 'sensor de lluvia' },
      { id: 'd', text: 'alerta sonora de reversa únicamente' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 23 del Reglamento 273-98 exige frenos de servicio efectivos y un freno de estacionamiento independiente.',
    applicableLicenses: ['A', 'B', 'C', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex22-espejos-limpiaparabrisas',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'AG-273-98',
    articleNumber: '24',
    type: 'SCENARIO',
    questionText:
      'Si manejas tu carro particular bajo lluvia fuerte y tienes los limpiaparabrisas rotos, ¿qué regla estás incumpliendo?',
    options: [
      { id: 'a', text: 'El Art. 24 del Reglamento 273-98, que exige espejos retrovisores y limpiaparabrisas funcionales' },
      { id: 'b', text: 'Ninguna si conduces con las ventanas abiertas' },
      { id: 'c', text: 'Solo aplica a vehículos de transporte pesado' },
      { id: 'd', text: 'El Art. 14 de la Ley de Tránsito' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 24 del Reglamento 273-98 obliga a portar espejos retrovisores en buen estado y limpiaparabrisas funcionales.',
    applicableLicenses: ['C', 'B', 'A'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex23-llantas-labrado',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'AG-273-98',
    articleNumber: '25',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: En un carro particular puedes usar llantas completamente lisas en la ciudad mientras no salgas a carretera.',
    options: [
      { id: 'a', text: 'Falso — El Art. 25 exige buen estado y labrado mínimo seguro en todo momento' },
      { id: 'b', text: 'Verdadero — Las llantas lisas agarran mejor en asfalto seco' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 25 del Reglamento 273-98 prohíbe circular con llantas deformadas o sin labrado mínimo que garantice adherencia.',
    applicableLicenses: ['C', 'M', 'B', 'A', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex24-cinturon-obligatorio-27',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'AG-273-98',
    articleNumber: '27',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo del Reglamento de Tránsito obliga a todo vehículo de cuatro o más ruedas a contar con cinturones de seguridad y exige su uso?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 27' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 48 Bis' },
      { id: 'c', text: 'Ley 132-96 · Art. 8' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 110' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 27 del Reglamento 273-98 establece la obligatoriedad de contar con cinturones de seguridad y utilizarlos durante la marcha.',
    applicableLicenses: ['C', 'B', 'A', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm1-ex25-silla-infantil-ninos',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'AG-273-98',
    articleNumber: '29',
    type: 'SCENARIO',
    questionText:
      'Si viajas en tu carro particular con un niño de 3 años, ¿cuál es la forma correcta y segura de llevarlo?',
    questionVariants: [
      'Cuando llevas a un niño pequeño en un automóvil familiar, ¿dónde y cómo debe ir ubicado según el Reglamento?',
      'Un familiar quiere cargar a un bebé en el asiento del copiloto durante un viaje corto. ¿Qué exige la norma para niños menores?',
    ],
    options: [
      { id: 'a', text: 'En el asiento trasero usando una silla infantil adecuada a su peso y talla' },
      { id: 'b', text: 'En los brazos del copiloto en el asiento delantero' },
      { id: 'c', text: 'En las piernas del conductor para mayor control' },
      { id: 'd', text: 'De pie entre los dos asientos delanteros' },
    ],
    distractorPool: [
      { id: 'd1', text: 'En los brazos del copiloto en el asiento delantero' },
      { id: 'd2', text: 'En las piernas del conductor para ir más atento' },
      { id: 'd3', text: 'De pie entre los dos asientos delanteros' },
      { id: 'd4', text: 'Adelante usando únicamente el cinturón de adulto' },
      { id: 'd5', text: 'En la palangana si es un pickup cerrado' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 29 del Reglamento 273-98 prohíbe llevar niños menores adelante o en brazos; deben viajar atrás con sistemas de retención infantil adecuados.',
    applicableLicenses: ['C', 'B'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex26-llanta-repuesto-tricket',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'AG-273-98',
    articleNumber: '31',
    type: 'CLOZE',
    questionText:
      'Según el Artículo 31 del Reglamento de Tránsito, todo automóvil debe portar llanta de repuesto en condiciones de uso, llave de ruedas y ___ .',
    questionVariants: [
      'Si se te pincha una llanta en la calle, el Reglamento exige llevar llanta de repuesto, llave de chuchos y ___ .',
      'Para cambiar una llanta sin quedar varado bloqueando el tráfico, es obligatorio cargar repuesto, llave y ___ .',
    ],
    options: [
      { id: 'a', text: 'gato o tricket' },
      { id: 'b', text: 'batería adicional' },
      { id: 'c', text: 'galón de gasolina' },
      { id: 'd', text: 'compresor eléctrico' },
    ],
    distractorPool: [
      { id: 'd1', text: 'batería adicional' },
      { id: 'd2', text: 'galón de gasolina' },
      { id: 'd3', text: 'compresor eléctrico' },
      { id: 'd4', text: 'cable de remolque de acero' },
      { id: 'd5', text: 'juego de bujías nuevas' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 31 del Reglamento 273-98 exige portar llanta de repuesto en buen estado, tricket y llave de chuchos.',
    applicableLicenses: ['C', 'B', 'A', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm1-ex27-extintor-y-triangulos',
    moduleSlug: 'fundamentos-y-documentacion',
    articleSourceCode: 'AG-273-98',
    articleNumber: '34',
    type: 'CLOZE',
    questionText:
      'De acuerdo con el Artículo 34 del Reglamento de Tránsito, todo vehículo de cuatro o más ruedas debe portar un extintor vigente y al menos ___ triángulos reflectivos.',
    questionVariants: [
      'Como equipo mínimo de emergencia en tu carro, debes llevar un extintor cargado y al menos ___ triángulos reflectivos.',
      'Si tu vehículo se queda averiado en la vía, necesitas señalizar usando al menos ___ triángulos reflectivos además del extintor.',
    ],
    options: [
      { id: 'a', text: 'dos' },
      { id: 'b', text: 'cuatro' },
      { id: 'c', text: 'seis' },
      { id: 'd', text: 'ninguno si tiene luces intermitentes' },
    ],
    distractorPool: [
      { id: 'd1', text: 'cuatro' },
      { id: 'd2', text: 'seis' },
      { id: 'd3', text: 'uno solo en la parte trasera' },
      { id: 'd4', text: 'tres obligatorios' },
      { id: 'd5', text: 'ninguno si tiene cuatro vías' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 34 del Reglamento 273-98 obliga a portar extintor cargado y vigente y al menos dos triángulos reflectivos de emergencia.',
    applicableLicenses: ['C', 'B', 'A', 'E'],
    difficulty: 1,
  },
];

