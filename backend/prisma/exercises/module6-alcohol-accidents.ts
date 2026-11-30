import type { SeedExercise } from '../seed-types.js';

export const MODULE_6_EXERCISES: SeedExercise[] = [
  // --- Existentes (conservando slugs) ---
  {
    slug: 'm6-ex1-multa-ebriedad',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '185',
    type: 'CLOZE',
    questionText:
      'Conducir en estado de ebriedad o bajo influencia de estupefacientes conlleva multas graves que inician en ___ y pueden llegar hasta Q25,000.00.',
    options: [
      { id: 'a', text: 'Q5,000.00' },
      { id: 'b', text: 'Q500.00' },
      { id: 'c', text: 'Q1,000.00' },
      { id: 'd', text: 'Q2,500.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 185 del Reglamento 273-98 impone multas desde Q5,000.00 hasta Q25,000.00 por conducción en estado de ebriedad, además de suspensión o cancelación de licencia.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex2-prueba-alcoholemia',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '40',
    type: 'MYTH_BUSTER',
    imageUrl: '/assets/exercises/m6_control_alcohol.jpg',
    questionText:
      'Mito o realidad: Si un agente te pide hacerte la prueba del alcoholímetro, puedes negarte sin ningún problema legal.',
    options: [
      { id: 'a', text: 'Falso — El Art. 40 obliga a someterse a las pruebas requeridas' },
      { id: 'b', text: 'Verdadero — Es completamente voluntaria' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 40 de la Ley de Tránsito (Decreto 132-96) prohíbe conducir bajo efectos de alcohol o drogas y obliga a todo conductor a someterse a las pruebas de alcoholemia requeridas.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex3-protocolo-accidente',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '39',
    type: 'SCENARIO',
    questionText:
      'Si te ves involucrado en un accidente donde hay una persona herida, ¿qué te obliga a hacer la ley?',
    options: [
      { id: 'a', text: 'Detenerte, auxiliar a los heridos, señalizar el área, avisar a socorro y esperar a la autoridad' },
      { id: 'b', text: 'Retirarte del lugar y presentarte al día siguiente' },
      { id: 'c', text: 'Mover el vehículo lejos antes de que llegue la policía' },
      { id: 'd', text: 'Solo dejar tu número de teléfono en el vidrio' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 39 del Decreto 132-96 obliga a detener la marcha, auxiliar a lesionados, señalizar el área, dar aviso a cuerpos de socorro y permanecer hasta que llegue la autoridad.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex4-responsabilidad-solidaria',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '29',
    type: 'CLOZE',
    questionText:
      'Según el Artículo 29 de la Ley de Tránsito, por los daños y perjuicios causados en un accidente responden solidariamente el conductor y ___ .',
    options: [
      { id: 'a', text: 'el propietario del vehículo' },
      { id: 'b', text: 'la municipalidad del sector' },
      { id: 'c', text: 'el fabricante del automóvil' },
      { id: 'd', text: 'el acompañante delantero' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 29 del Decreto 132-96 establece responsabilidad solidaria entre el conductor y el propietario del vehículo por daños materiales o personales a terceros.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm6-ex5-articulo-ebriedad',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '185',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo del Reglamento de Tránsito contempla la suspensión de licencia y multas de Q5,000 a Q25,000 por conducir ebrio?',
    options: [
      { id: 'a', text: 'Reglamento 273-98 · Art. 185' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 182' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 180' },
      { id: 'd', text: 'Ley 132-96 · Art. 15' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 185 del Reglamento 273-98 regula las sanciones económicas más altas y la suspensión o cancelación de licencia por ebriedad.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm6-ex6-transporte-colectivo-alcohol',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '185',
    type: 'SCENARIO',
    questionText:
      '¿Por qué las multas del Art. 185 pueden escalar hasta Q25,000.00 en determinados conductores?',
    options: [
      { id: 'a', text: 'Por reincidencia, conducción de transporte colectivo/carga o si se provocaron daños o lesiones' },
      { id: 'b', text: 'Por tener la calcomanía vencida por más de un mes' },
      { id: 'c', text: 'Únicamente cuando se conduce motocicleta sin chaleco' },
      { id: 'd', text: 'Cuando se estaciona frente a un hidrante' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 185 del Reglamento 273-98 agrava las sanciones hasta Q25,000.00 en casos de reincidencia, transporte colectivo o de carga, o cuando ocurren daños o lesiones.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm6-ex7-no-huir-accidente',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '39',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo de la Ley de Tránsito prohíbe huir tras un hecho de tránsito y obliga a auxiliar a las personas lesionadas?',
    options: [
      { id: 'a', text: 'Ley 132-96 · Art. 39' },
      { id: 'b', text: 'Reglamento 273-98 · Art. 181' },
      { id: 'c', text: 'Ley 132-96 · Art. 14' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 96' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 39 de la Ley de Tránsito (Decreto 132-96) exige detener la marcha, auxiliar a heridos, señalizar el área, avisar a socorro y esperar a la autoridad.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm6-ex8-drogas-conduccion',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '40',
    type: 'CLOZE',
    questionText:
      'El Artículo 40 de la Ley de Tránsito prohíbe terminantemente conducir vehículos en la vía pública bajo la influencia de bebidas alcohólicas, drogas o ___ .',
    options: [
      { id: 'a', text: 'estupefacientes' },
      { id: 'b', text: 'bebidas hidratantes' },
      { id: 'c', text: 'vitaminas' },
      { id: 'd', text: 'café' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 40 del Decreto 132-96 prohíbe conducir bajo la influencia de alcohol, drogas o estupefacientes y obliga a someterse a las pruebas requeridas.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },

  // --- Nuevos ejercicios Módulo 6 (18 ejercicios) ---
  {
    slug: 'm6-ex9-suspension-licencia-24',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '24',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo de la Ley de Tránsito faculta la suspensión temporal de la licencia por acumulación de infracciones graves o conducción bajo efectos de alcohol?',
    options: [
      { id: 'a', text: 'Ley 132-96 · Art. 24' },
      { id: 'b', text: 'Ley 132-96 · Art. 1' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 19' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 180' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 24 del Decreto 132-96 regula las causales de suspensión temporal de la licencia de conducir.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm6-ex10-cancelacion-definitiva-25',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '25',
    type: 'SCENARIO',
    questionText:
      'Un conductor reincide por segunda vez conduciendo en estado de ebriedad o se descubre que obtuvo su licencia con documentos falsos. ¿Qué sanción procede según el Art. 25?',
    options: [
      { id: 'a', text: 'Cancelación definitiva de la licencia de conducir' },
      { id: 'b', text: 'Solo multa de Q100.00' },
      { id: 'c', text: 'Suspensión por 24 horas' },
      { id: 'd', text: 'Cambio automático a licencia Tipo E' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 25 del Decreto 132-96 ordena la cancelación de la licencia por reincidencia en ebriedad, causar muerte/lesiones graves por imprudencia o usar documentos falsos.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex11-responsabilidad-penal-31',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '31',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: Si ya pagaste la boleta de multa administrativa después de un accidente con lesionados, ya no puedes ser procesado penalmente.',
    options: [
      { id: 'a', text: 'Falso — El Art. 31 aclara que las multas no eximen de la responsabilidad penal' },
      { id: 'b', text: 'Verdadero — Nadie puede ser juzgado si ya pagó la multa de tránsito' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 31 del Decreto 132-96 establece que las sanciones administrativas se aplican sin perjuicio de la responsabilidad penal conforme al Código Penal.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex12-prestamo-vehiculo-dueno-29',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '29',
    type: 'SCENARIO',
    questionText:
      'Si prestas tu carro particular a un amigo y provoca un choque dañando un poste y otro carro, ¿tienes responsabilidad económica como dueño?',
    options: [
      { id: 'a', text: 'Sí, el propietario y el conductor son solidariamente responsables por los daños (Art. 29)' },
      { id: 'b', text: 'No, la responsabilidad es exclusivamente de quien manejaba' },
      { id: 'c', text: 'Solo si ibas de copiloto' },
      { id: 'd', text: 'No, si el vehículo tiene más de 10 años' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 29 de la Ley de Tránsito establece responsabilidad civil solidaria entre el propietario y el conductor.',
    applicableLicenses: ['C', 'B', 'A', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex13-accidente-solo-danos-materiales',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '39',
    type: 'SCENARIO',
    questionText:
      'Ocurre una colisión leve en ciudad sin heridos, pero ambos vehículos quedaron obstruyendo el tráfico en plena hora pico. ¿Qué debes hacer primero?',
    options: [
      { id: 'a', text: 'Detenerte, encender luces de emergencia, señalizar con triángulos y coordinar con autoridad/aseguradora' },
      { id: 'b', text: 'Acelerar e irte sin hablar con el otro conductor' },
      { id: 'c', text: 'Apagar todas las luces y cerrar el vehículo' },
      { id: 'd', text: 'Dejar el vehículo sin señalización en medio de una curva' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 39 exige detener la marcha, señalizar el área para evitar nuevos choques y esperar la intervención correspondiente.',
    applicableLicenses: ['C', 'B', 'A', 'M'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex14-cafe-alcohol-mito',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '40',
    type: 'MYTH_BUSTER',
    imageUrl: '/assets/exercises/m6_control_alcohol.jpg',
    questionText:
      'Mito o realidad: Tomar café cargado o una ducha fría elimina el alcohol en la sangre para pasar la prueba del alcoholímetro.',
    options: [
      { id: 'a', text: 'Falso — Solo el tiempo permite que el organismo metabolice el alcohol' },
      { id: 'b', text: 'Verdadero — El café reduce a cero los grados de alcohol' },
    ],
    correctOptionId: 'a',
    explanation:
      'Ni el café ni el agua fría eliminan el alcohol de la sangre; si bebiste, no conduzcas (Art. 40 Ley 132-96).',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex15-moto-alcohol-sancion',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '185',
    type: 'MYTH_BUSTER',
    questionText:
      'Mito o realidad: La multa mínima de Q5,000.00 por conducir bajo efectos de alcohol aplica solo a automóviles y no a motociclistas.',
    options: [
      { id: 'a', text: 'Falso — El Art. 185 aplica por igual a motocicletas y todo vehículo automotor' },
      { id: 'b', text: 'Verdadero — Las motos solo pagan Q500.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'Tanto la Ley 132-96 (Art. 40) como el Reglamento 273-98 (Art. 185) sancionan por igual a conductores de motocicletas y automóviles.',
    applicableLicenses: ['M', 'C'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex16-pesado-alcohol-agravante',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'AG-273-98',
    articleNumber: '185',
    type: 'CLOZE',
    questionText:
      'Cuando quien conduce en estado de ebriedad opera un vehículo de transporte colectivo de pasajeros o de carga (Licencia A/B), la multa puede alcanzar hasta ___ .',
    options: [
      { id: 'a', text: 'Q25,000.00' },
      { id: 'b', text: 'Q1,000.00' },
      { id: 'c', text: 'Q500.00' },
      { id: 'd', text: 'Q3,000.00' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 185 del Reglamento 273-98 eleva la multa hasta Q25,000.00 para transporte colectivo o de carga, reincidencia o accidentes con daños.',
    applicableLicenses: ['A', 'B'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex17-pesado-seguro-terceros',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '30',
    type: 'SCENARIO',
    questionText:
      'Una empresa de transporte extraurbano (Licencia A) opera un bus sin seguro obligatorio vigente. ¿Qué artículo de la Ley de Tránsito infringe?',
    options: [
      { id: 'a', text: 'El Art. 30, que exige seguro obligatorio de responsabilidad civil para transporte colectivo, escolar y carga' },
      { id: 'b', text: 'Ninguno, el seguro es opcional en todo transporte' },
      { id: 'c', text: 'El Art. 19 del Reglamento sobre placas' },
      { id: 'd', text: 'El Art. 50 sobre uso de bocina' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 30 del Decreto 132-96 obliga a contar con seguro vigente en transporte colectivo, escolar y de carga.',
    applicableLicenses: ['A', 'B'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex18-maquinaria-alcohol-obra',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '40',
    type: 'SCENARIO',
    questionText:
      'Operas maquinaria industrial (Licencia E) trasladándola por una calle pública tras haber ingerido bebidas alcohólicas. ¿Aplica el Art. 40?',
    options: [
      { id: 'a', text: 'Sí, está prohibido conducir cualquier vehículo en vía pública bajo influencia de alcohol' },
      { id: 'b', text: 'No, la maquinaria agrícola e industrial está exenta' },
      { id: 'c', text: 'Solo aplica en autopistas' },
      { id: 'd', text: 'No, si circulas a menos de 15 km/h' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 40 de la Ley de Tránsito prohíbe conducir cualquier tipo de vehículo en la vía pública bajo efectos de alcohol o drogas.',
    applicableLicenses: ['E'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex19-penal-codigo-31',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '31',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo de la Ley de Tránsito remite al Código Penal cuando de un hecho de tránsito resulten personas lesionadas o fallecidas?',
    options: [
      { id: 'a', text: 'Ley 132-96 · Art. 31' },
      { id: 'b', text: 'Ley 132-96 · Art. 18' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 46' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 179' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 31 del Decreto 132-96 deja a salvo la responsabilidad penal cuando ocurren lesiones o muertes.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm6-ex20-cancelacion-documentos-falsos',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '25',
    type: 'ARTICLE_MATCH',
    questionText:
      '¿Qué artículo ordena la cancelación de la licencia cuando fue obtenida mediante documentos falsos o por reincidencia en ebriedad?',
    options: [
      { id: 'a', text: 'Ley 132-96 · Art. 25' },
      { id: 'b', text: 'Ley 132-96 · Art. 23' },
      { id: 'c', text: 'Reglamento 273-98 · Art. 105' },
      { id: 'd', text: 'Reglamento 273-98 · Art. 80' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 25 del Decreto 132-96 establece las causales de cancelación definitiva de la licencia.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 2,
  },
  {
    slug: 'm6-ex21-suspension-acumulacion-24',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '24',
    type: 'CLOZE',
    questionText:
      'Conforme al Artículo 24, el Departamento de Tránsito puede suspender temporalmente la licencia por acumulación reiterada de infracciones graves, por orden judicial o por ___ .',
    options: [
      { id: 'a', text: 'conducir bajo influencia de alcohol o drogas' },
      { id: 'b', text: 'cambiar el color del vehículo' },
      { id: 'c', text: 'vender el automóvil' },
      { id: 'd', text: 'solicitar duplicado por extravío' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 24 del Decreto 132-96 contempla la suspensión temporal por alcohol/drogas, reincidencia grave o resolución judicial.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex22-auxilio-heridos-39',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '39',
    type: 'CLOZE',
    questionText:
      'En un hecho de tránsito con lesionados, el conductor involucrado debe detenerse, auxiliar a las víctimas, señalizar el área y ___ hasta que llegue la autoridad.',
    options: [
      { id: 'a', text: 'permanecer en el lugar' },
      { id: 'b', text: 'retirarse a su domicilio' },
      { id: 'c', text: 'retirar las placas del vehículo' },
      { id: 'd', text: 'continuar su ruta' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 39 del Decreto 132-96 prohíbe abandonar la escena y exige permanecer en el lugar hasta la llegada de la autoridad.',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex23-consignacion-ebriedad-33',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '33',
    type: 'SCENARIO',
    imageUrl: '/assets/exercises/m6_control_alcohol.jpg',
    questionText:
      'Si en un retén nocturno un piloto da positivo en la prueba de alcoholemia, además de la multa, ¿qué pasa con su carro y licencia?',
    options: [
      { id: 'a', text: 'Se retiene la licencia y se consigna el vehículo al predio municipal (Art. 33)' },
      { id: 'b', text: 'Puede seguir manejando despacio hasta su casa' },
      { id: 'c', text: 'Solo le piden que tome agua y continúe' },
      { id: 'd', text: 'Le entregan un reconocimiento' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 33 de la Ley de Tránsito faculta la retención de documentos y consignación del vehículo al predio municipal cuando se conduce en estado de ebriedad.',
    applicableLicenses: ['C', 'M', 'B', 'A'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex24-moto-accidente-39',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '39',
    type: 'SCENARIO',
    questionText:
      'Si manejas moto y golpeas a un peatón al cruzar una calle, ¿qué es lo primero que exige la ley?',
    options: [
      { id: 'a', text: 'Detener la marcha, auxiliar al herido, señalizar y llamar a cuerpos de socorro' },
      { id: 'b', text: 'Acelerar aprovechando que la moto pasa entre el tráfico' },
      { id: 'c', text: 'Dejar la moto estacionada e irte caminando' },
      { id: 'd', text: 'Mover al herido sin llamar a ambulancia' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 39 obliga a todo conductor (incluidos motociclistas) a detenerse, auxiliar, señalizar y avisar a socorro.',
    applicableLicenses: ['M'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex25-maquinaria-responsabilidad-29',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '29',
    type: 'SCENARIO',
    questionText:
      'Un operador de maquinaria industrial (Licencia E) daña un semáforo y un vehículo estacionado mientras maniobra en la vía. ¿Quién responde civilmente?',
    options: [
      { id: 'a', text: 'Solidariamente el operador (conductor) y el propietario de la maquinaria (Art. 29)' },
      { id: 'b', text: 'Únicamente la municipalidad' },
      { id: 'c', text: 'Nadie, por tratarse de maquinaria de trabajo' },
      { id: 'd', text: 'Solo el dueño del carro estacionado' },
    ],
    correctOptionId: 'a',
    explanation:
      'El Art. 29 establece responsabilidad solidaria entre conductor y propietario por cualquier daño causado en circulación.',
    applicableLicenses: ['E'],
    difficulty: 1,
  },
  {
    slug: 'm6-ex26-carga-liviana-responsabilidad-penal',
    moduleSlug: 'alcohol-accidentes-responsabilidad',
    articleSourceCode: 'DEC-132-96',
    articleNumber: '31',
    type: 'SCENARIO',
    questionText:
      'Un conductor de panel de reparto (Licencia B) causa lesiones graves a un peatón por conducir a exceso de velocidad. ¿Qué consecuencias legales enfrenta?',
    options: [
      { id: 'a', text: 'Sanción administrativa de tránsito más responsabilidad penal y civil (Arts. 29 y 31)' },
      { id: 'b', text: 'Únicamente una multa de Q100.00' },
      { id: 'c', text: 'Ninguna si es horario laboral' },
      { id: 'd', text: 'Solo amonestación verbal' },
    ],
    correctOptionId: 'a',
    explanation:
      'Los Arts. 29 y 31 de la Ley de Tránsito establecen la coexistencia de sanciones administrativas, responsabilidad civil y responsabilidad penal.',
    applicableLicenses: ['B', 'A', 'C'],
    difficulty: 1,
  },
];

