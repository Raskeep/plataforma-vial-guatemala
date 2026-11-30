import type { SeedArticle } from './seed-types.js';

export const REGLAMENTO_ARTICLES: SeedArticle[] = [
  // ============================================================================
  // REGLAMENTO DE TRÁNSITO (ACUERDO GUBERNATIVO 273-98)
  // ============================================================================
  {
    sourceCode: 'AG-273-98',
    articleNumber: '10',
    title: 'Documentos obligatorios que debe portar el conductor',
    fullText:
      'Artículo 10 del Reglamento de Tránsito: Todo conductor está obligado a portar en original y vigentes: licencia de conducir correspondiente al tipo de vehículo, tarjeta de circulación del vehículo y comprobante del pago del impuesto de circulación (calcomanía) del año en curso, debiendo exhibirlos cuando la autoridad de tránsito los solicite.',
    plainSummary:
      'Siempre debes llevar en físico o formato oficial vigente tu licencia, la tarjeta de circulación y la calcomanía del año pagada.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['documentos', 'tarjeta de circulacion', 'calcomania', 'licencia'],
    isExamRelevant: true,
    moduleSlugs: ['fundamentos-y-documentacion'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '19',
    title: 'Portación y visibilidad de placas de circulación',
    fullText:
      'Artículo 19 del Reglamento de Tránsito: Todo vehículo automotor que circule en la vía pública debe portar sus placas de circulación en los lugares designados para ello, completamente legibles, sin marcos o cubiertas que impidan su lectura e iluminadas durante la noche.',
    plainSummary:
      'Las placas del vehículo deben estar siempre colocadas, limpias, visibles y sin vidrios oscuros o accesorios que tapen los números.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['placas', 'visibilidad', 'iluminacion'],
    isExamRelevant: true,
    moduleSlugs: ['fundamentos-y-documentacion'],
  },
  // --- Equipamiento obligatorio del vehículo (Arts. 23 al 34) ---
  {
    sourceCode: 'AG-273-98',
    articleNumber: '23',
    title: 'Sistema de frenos de servicio y estacionamiento',
    fullText:
      'Artículo 23 del Reglamento de Tránsito: Todo vehículo automotor deberá estar equipado con frenos de servicio capaces de detener el vehículo con seguridad a cualquier velocidad y carga, así como un freno de estacionamiento (emergencia) independiente.',
    plainSummary:
      'Tu vehículo debe tener frenos principales efectivos y freno de mano/emergencia funcionando correctamente.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['frenos', 'equipamiento', 'freno de mano', 'seguridad'],
    isExamRelevant: true,
    moduleSlugs: ['fundamentos-y-documentacion'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '24',
    title: 'Espejos retrovisores y limpiaparabrisas obligatorios',
    fullText:
      'Artículo 24 del Reglamento de Tránsito: Todo vehículo automotor debe contar con espejo retrovisor interior y espejos laterales exteriores que brinden visibilidad hacia atrás, además de limpiaparabrisas en buen estado en vehículos con parabrisas.',
    plainSummary:
      'Es obligatorio contar con espejos retrovisores intactos y plumillas limpiaparabrisas funcionales para lluvia.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['espejos', 'retrovisores', 'limpiaparabrisas', 'visibilidad'],
    isExamRelevant: true,
    moduleSlugs: ['fundamentos-y-documentacion'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '25',
    title: 'Estado mínimo de las llantas y profundidad de labrado',
    fullText:
      'Artículo 25 del Reglamento de Tránsito: Los neumáticos de todo vehículo deberán encontrarse en buen estado, sin grietas ni deformaciones peligrosas, con un labrado mínimo seguro que garantice adherencia en pavimento seco y mojado.',
    plainSummary:
      'No puedes circular con llantas lisas o dañadas; deben tener buen labrado para evitar derrapes bajo lluvia.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['llantas', 'neumaticos', 'labrado', 'seguridad'],
    isExamRelevant: true,
    moduleSlugs: ['fundamentos-y-documentacion'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '26',
    title: 'Seguridad y sujeción de carga en transporte pesado',
    fullText:
      'Artículo 26 del Reglamento de Tránsito: Los vehículos de transporte de carga deben transportar la mercancía debidamente asegurada y cubierta para evitar derrames o caídas en la vía pública, respetando los límites de peso y dimensiones autorizados y portando cintas reflectivas laterales y traseras.',
    plainSummary:
      'Los camiones y vehículos de carga deben llevar la carga bien amarrada o tapada con lona, sin exceder el peso máximo y con cintas reflectivas visibles.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'E'],
    keywords: ['carga', 'transporte pesado', 'camion', 'peso', 'reflectivas'],
    isExamRelevant: true,
    moduleSlugs: ['motocicletas-transporte-pesado'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '27',
    title: 'Uso obligatorio de cinturones de seguridad',
    fullText:
      'Artículo 27 del Reglamento de Tránsito: Todo vehículo automotor de cuatro o más ruedas debe contar con cinturones de seguridad en buen estado para el conductor y los pasajeros, siendo obligatorio su uso en todo momento durante la circulación.',
    plainSummary:
      'El conductor y los pasajeros deben usar el cinturón de seguridad abrochado en todo trayecto.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'E'],
    keywords: ['cinturon', 'cinturon de seguridad', 'equipamiento'],
    isExamRelevant: true,
    moduleSlugs: ['fundamentos-y-documentacion', 'infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '29',
    title: 'Protección y sillas especiales para niños en el vehículo',
    fullText:
      'Artículo 29 del Reglamento de Tránsito: Los niños menores de edad no deben viajar en los asientos delanteros ni sobre las piernas del conductor; los infantes deben ser transportados en los asientos traseros con sistemas de retención o sillas infantiles adecuadas a su peso y talla.',
    plainSummary:
      'Los niños pequeños deben ir en el asiento trasero usando silla infantil o sistema de retención, nunca adelante ni en los brazos.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C'],
    keywords: ['ninos', 'silla infantil', 'asiento trasero', 'seguridad'],
    isExamRelevant: true,
    moduleSlugs: ['fundamentos-y-documentacion'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '31',
    title: 'Llanta de repuesto, tricket y llave de chuchos obligatorios',
    fullText:
      'Artículo 31 del Reglamento de Tránsito: Todo automóvil o vehículo de carga debe portar una llanta de repuesto en condiciones de uso, así como herramienta básica (gato o tricket y llave de ruedas) para atender pinchazos sin obstruir la vía.',
    plainSummary:
      'Debes llevar siempre llanta de repuesto inflada, tricket y llave de chuchos en tu vehículo.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'E'],
    keywords: ['llanta de repuesto', 'tricket', 'herramienta', 'equipamiento'],
    isExamRelevant: true,
    moduleSlugs: ['fundamentos-y-documentacion', 'infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '34',
    title: 'Extintor vigente y triángulos reflectivos de emergencia',
    fullText:
      'Artículo 34 del Reglamento de Tránsito: Todo vehículo automotor de cuatro o más ruedas debe portar un extintor de incendios cargado y vigente, y al menos dos triángulos reflectivos de señalización para colocarlos a distancia prudencial en caso de avería en la vía.',
    plainSummary:
      'Es obligatorio cargar un extintor vigente y triángulos reflectivos para señalizar si tu vehículo se queda varado.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'E'],
    keywords: ['extintor', 'triangulos', 'emergencia', 'equipamiento'],
    isExamRelevant: true,
    moduleSlugs: ['fundamentos-y-documentacion', 'infracciones-multas-retenciones'],
  },

  // --- Uso reglamentario de luces (Arts. 45 al 53) ---
  {
    sourceCode: 'AG-273-98',
    articleNumber: '45',
    title: 'Horario obligatorio para encender las luces del vehículo',
    fullText:
      'Artículo 45 del Reglamento de Tránsito: Todo vehículo debe circular con sus luces encendidas desde las dieciocho horas (6:00 p.m.) hasta las seis horas (6:00 a.m.) del día siguiente, y durante el día cuando exista lluvia intensa, neblina o poca visibilidad.',
    plainSummary:
      'Debes encender tus luces entre 6:00 p.m. y 6:00 a.m., o de día cuando llueva fuerte o haya neblina.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['luces', 'horario', 'noche', 'neblina', 'lluvia'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '46',
    title: 'Uso correcto de luces bajas y cambio de luces altas',
    fullText:
      'Artículo 46 del Reglamento de Tránsito: En zonas urbanas iluminadas debe circularse con luz baja. En carretera está permitido el uso de luces altas, pero el conductor deberá cambiar a luz baja al menos a 150 metros antes de cruzarse con otro vehículo en sentido contrario o al seguir de cerca a otro.',
    plainSummary:
      'En ciudad usa siempre luz baja. En carretera cambia de luz alta a baja cuando venga otro carro de frente o vayas detrás de uno para no encandilarlo.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['luces altas', 'luces bajas', 'encandilar', 'carretera'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '47',
    title: 'Prohibición de luces deslumbrantes y accesorios no autorizados',
    fullText:
      'Artículo 47 del Reglamento de Tránsito: Queda prohibido instalar y utilizar en vehículos particulares luces estroboscópicas, torretas de emergencia, barras LED deslumbrantes o focos de colores no autorizados que confundan o encandilen a otros conductores.',
    plainSummary:
      'No puedes poner barras LED encandilantes, estrobos ni luces de policía/ambulancia en carros particulares.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['luces', 'estroboscopicas', 'led', 'deslumbrantes', 'prohibicion'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '48',
    title: 'Uso de luces intermitentes de emergencia y neblineras',
    fullText:
      'Artículo 48 del Reglamento de Tránsito: Las luces intermitentes de emergencia deben utilizarse únicamente cuando el vehículo se encuentre detenido por avería o peligro en la vía. Las neblineras solo deben encenderse ante neblina, humo o lluvia severa.',
    plainSummary:
      'Las luces de emergencia son para cuando estás varado o ante un peligro repentino; las neblineras solo se usan con neblina o lluvia fuerte.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['luces intermitentes', 'emergencia', 'neblineras'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '48 Bis',
    title: 'Uso obligatorio de casco y chaleco reflectivo en motocicleta',
    fullText:
      'Artículo 48 Bis del Reglamento de Tránsito: El conductor y acompañante de motocicleta o motobicicleta están obligados a portar casco protector debidamente abrochado y chaleco o prenda con material reflectivo visible, especialmente en horario nocturno o condiciones de baja visibilidad.',
    plainSummary:
      'Tanto quien maneja la moto como el acompañante deben usar casco certificado abrochado y chaleco reflectivo visible.',
    fineAmountGtq: null,
    applicableLicenses: ['M'],
    keywords: ['casco', 'chaleco', 'motocicleta', 'moto', 'reflectivo'],
    isExamRelevant: true,
    moduleSlugs: ['motocicletas-transporte-pesado'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '49',
    title: 'Normas de circulación para motocicletas',
    fullText:
      'Artículo 49 del Reglamento de Tránsito: Las motocicletas deben circular ocupando su carril correspondiente, con la luz delantera encendida de forma permanente. Se prohíbe circular entre filas de vehículos en movimiento (zigzaguear), circular sobre aceras y transportar más personas de las autorizadas en la tarjeta de circulación.',
    plainSummary:
      'En moto debes ocupar un carril, mantener la luz encendida y llevar máximo dos personas (según tarjeta). Está prohibido zigzaguear entre carros o subirte a la banqueta.',
    fineAmountGtq: null,
    applicableLicenses: ['M'],
    keywords: ['motocicleta', 'moto', 'carril', 'zigzag', 'acompaniante'],
    isExamRelevant: true,
    moduleSlugs: ['motocicletas-transporte-pesado'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '50',
    title: 'Uso reglamentario de la bocina o claxon',
    fullText:
      'Artículo 50 del Reglamento de Tránsito: La bocina o claxon debe utilizarse únicamente para prevenir un accidente o advertir peligro inminente, quedando prohibido su uso innecesario frente a hospitales, escuelas o en embotellamientos.',
    plainSummary:
      'La bocina solo se usa para evitar un choque o advertir un peligro; no debes pitar por desesperación en el tráfico ni frente a hospitales o escuelas.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['bocina', 'claxon', 'ruido', 'hospitales', 'escuelas'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '52',
    title: 'Luces de freno y retroceso obligatorias',
    fullText:
      'Artículo 52 del Reglamento de Tránsito: Todo vehículo automotor debe contar con luces rojas de freno que se enciendan al presionar el pedal y luces blancas de retroceso que adviertan cuando se engrana la marcha atrás.',
    plainSummary:
      'Debes mantener en buen estado las luces rojas de freno (stop) y las luces blancas de reversa.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['luces', 'freno', 'stop', 'retroceso', 'reversa'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '53',
    title: 'Reflectores traseros y luces de posición en vehículos',
    fullText:
      'Artículo 53 del Reglamento de Tránsito: Todo vehículo debe portar luces de posición (cuartos) delanteras y traseras, así como reflectores rojos en la parte posterior para ser visible aun cuando el motor esté apagado.',
    plainSummary:
      'Las luces de posición y reflectores traseros permiten que otros conductores vean tu vehículo estacionado o en penumbra.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['luces', 'reflectores', 'posicion', 'visibilidad'],
    isExamRelevant: false,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },

  // --- Señalización y Prioridad de Paso ---
  {
    sourceCode: 'AG-273-98',
    articleNumber: '56',
    title: 'Jerarquía de las señales de tránsito',
    fullText:
      'Artículo 56 del Reglamento de Tránsito: El orden de prioridad entre los distintos tipos de señales de tránsito es el siguiente: 1) Indicaciones y señales de los agentes de la Policía Nacional Civil o policía municipal de tránsito; 2) Señales circunstanciales y de obras; 3) Semáforos; 4) Señales verticales; 5) Marcas sobre el pavimento.',
    plainSummary:
      'Si un agente de tránsito (PMT/PNC) te da una orden, esta prevalece sobre el semáforo y cualquier otra señal. El orden de mando es: Agente > Obras > Semáforo > Señal vertical > Pintura en el suelo.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['jerarquia', 'senales', 'agente', 'pmt', 'semaforo', 'prioridad'],
    isExamRelevant: true,
    moduleSlugs: ['senalizacion-y-prioridad'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '59',
    title: 'Luces del semáforo y giro a la derecha',
    fullText:
      'Artículo 59 del Reglamento de Tránsito: La luz verde indica vía libre; la luz amarilla advierte cambio próximo a rojo y obliga a detenerse si es posible hacerlo con seguridad; la luz roja obliga a detenerse antes de la línea de parada. El giro a la derecha con luz roja está permitido únicamente si no existe señal que lo prohíba y cediendo el paso a peatones y vehículos con vía.',
    plainSummary:
      'Rojo es alto total antes de la línea blanca; amarillo advierte que debes frenar si es seguro; puedes cruzar a la derecha en rojo solo si no hay rótulo que lo prohíba y cediendo el paso.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['semaforo', 'luz roja', 'amarillo', 'giro derecha'],
    isExamRelevant: true,
    moduleSlugs: ['senalizacion-y-prioridad'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '64',
    title: 'Prioridad de paso en intersecciones y rotondas',
    fullText:
      'Artículo 64 del Reglamento de Tránsito: En intersecciones sin señalización, tiene prioridad el vehículo que se aproxima por la derecha. En las rotondas o redondeles, tienen prioridad absoluta los vehículos que ya se encuentran circulando dentro de la rotonda sobre aquellos que pretenden ingresar.',
    plainSummary:
      'En cruces sin señal de alto, pasa primero quien viene por tu derecha. En los redondeles o rotondas, siempre lleva la vía quien ya está girando adentro.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['prioridad', 'rotonda', 'redondel', 'interseccion', 'derecha'],
    isExamRelevant: true,
    moduleSlugs: ['senalizacion-y-prioridad'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '67',
    title: 'Prioridad para vehículos de emergencia',
    fullText:
      'Artículo 67 del Reglamento de Tránsito: Los vehículos de emergencia (ambulancias, bomberos, Policía Nacional Civil y rescate) que circulen con sirena y luces de emergencia encendidas tienen prioridad absoluta de paso. Todo conductor deberá orillarse hacia la derecha y detenerse si es necesario para facilitarles el paso.',
    plainSummary:
      'Al escuchar sirenas de ambulancias, bomberos o policía, debes orillarte a la derecha y abrir paso de inmediato.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['emergencia', 'ambulancia', 'bomberos', 'sirena', 'prioridad'],
    isExamRelevant: true,
    moduleSlugs: ['senalizacion-y-prioridad'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '75',
    title: 'Preferencia de paso para peatones',
    fullText:
      'Artículo 75 del Reglamento de Tránsito: Los peatones tienen prioridad de paso sobre los vehículos en los pasos peatonales (cebras), en las aceras y al girar un vehículo hacia otra vía donde existan peatones cruzando.',
    plainSummary:
      'El peatón siempre tiene la prioridad en los pasos de cebra y al cruzar una esquina cuando tú vas a cruzar o doblar.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['peaton', 'cebra', 'paso peatonal', 'acera'],
    isExamRelevant: true,
    moduleSlugs: ['senalizacion-y-prioridad'],
  },

  // --- Normas de circulación, rebase, virajes, marcha atrás (Arts. 78 al 105) ---
  {
    sourceCode: 'AG-273-98',
    articleNumber: '78',
    title: 'Circulación por el carril derecho y uso de carriles',
    fullText:
      'Artículo 78 del Reglamento de Tránsito: Los vehículos deben circular por la mitad derecha de la calzada y utilizar el carril izquierdo únicamente para adelantar o virar a la izquierda cuando la vía tenga dos o más carriles en el mismo sentido.',
    plainSummary:
      'Circula siempre por tu derecha; el carril izquierdo es para rebasar o girar a la izquierda.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['carril derecho', 'carril izquierdo', 'circulacion'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '80',
    title: 'Distancia lateral al adelantar ciclistas y motociclistas',
    fullText:
      'Artículo 80 del Reglamento de Tránsito: Al rebasar o adelantar a ciclistas o motociclistas, todo conductor debe guardar una distancia lateral mínima de seguridad (al menos 1.5 metros) para evitar desestabilizarlos por el desplazamiento de aire.',
    plainSummary:
      'Cuando rebases a un ciclista o motociclista, deja al menos 1.5 metros de espacio lateral para no ponerlo en riesgo.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['ciclista', 'motociclista', 'distancia lateral', 'rebase'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras', 'motocicletas-transporte-pesado'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '82',
    title: 'Distancia de seguridad entre vehículos',
    fullText:
      'Artículo 82 del Reglamento de Tránsito: Todo conductor que circule detrás de otro vehículo debe mantener una distancia de seguimiento prudente que le permita detenerse sin colisionar en caso de frenado brusco del vehículo que le precede.',
    plainSummary:
      'No te pegues al carro de adelante; guarda una distancia segura (regla de los 3 segundos) para poder frenar a tiempo.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['distancia', 'seguimiento', 'colision', 'frenado'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '85',
    title: 'Prioridad en pendientes y tramos estrechos',
    fullText:
      'Artículo 85 del Reglamento de Tránsito: En tramos estrechos o cuestas donde no quepan dos vehículos simultáneamente, tiene prioridad de paso el vehículo que asciende la pendiente frente al que desciende, salvo que exista espacio para apartarse.',
    plainSummary:
      'En una cuesta estrecha, lleva la vía el vehículo que va subiendo sobre el que va bajando.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['cuesta', 'pendiente', 'tramo estrecho', 'prioridad'],
    isExamRelevant: true,
    moduleSlugs: ['senalizacion-y-prioridad'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '88',
    title: 'Incorporación segura a la circulación desde garajes o parqueos',
    fullText:
      'Artículo 88 del Reglamento de Tránsito: El conductor que salga de un garaje, estacionamiento o vía privada para incorporarse a la vía pública debe ceder el paso absoluto a los peatones de la acera y a los vehículos que ya circulan por la calzada.',
    plainSummary:
      'Al salir de un parqueo o garaje, debes detenerte y ceder el paso primero a los peatones y luego a los carros que ya vienen en la calle.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['incorporacion', 'garaje', 'parqueo', 'ceder el paso'],
    isExamRelevant: true,
    moduleSlugs: ['senalizacion-y-prioridad'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '90',
    title: 'Prioridad en incorporaciones, carriles de aceleración y pasos a desnivel',
    fullText:
      'Artículo 90 del Reglamento de Tránsito: Quien utilice un carril de aceleración o rampa de acceso a una autopista o paso a desnivel deberá ceder el paso a los vehículos que ya circulan por la vía principal.',
    plainSummary:
      'Al entrar a un paso a desnivel o vía rápida desde un carril de incorporación, cede el paso a quienes ya vienen circulando en la vía principal.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['incorporacion', 'paso a desnivel', 'carril aceleracion', 'prioridad'],
    isExamRelevant: true,
    moduleSlugs: ['senalizacion-y-prioridad'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '93',
    title: 'Reglas y prohibiciones para rebasar o adelantar',
    fullText:
      'Artículo 93 del Reglamento de Tránsito: Todo adelantamiento deberá efectuarse por el lado izquierdo, verificando visibilidad suficiente y espacio libre. Se prohíbe estrictamente rebasar en curvas, cambios de rasante sin visibilidad, pasos peatonales, intersecciones, puentes o donde exista línea continua.',
    plainSummary:
      'Solo se rebasa por la izquierda y cuando tengas visibilidad clara. Nunca rebases en curvas, puentes, cruces ni sobre línea amarilla continua.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['adelantar', 'rebasar', 'rebase', 'linea continua', 'curva'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '96',
    title: 'Uso obligatorio de luces direccionales',
    fullText:
      'Artículo 96 del Reglamento de Tránsito: Toda maniobra de giro, cambio de carril, incorporación o detención deberá anunciarse con suficiente anticipación mediante las luces direccionales del vehículo o, en su defecto, señales manuales reglamentarias.',
    plainSummary:
      'Debes poner tus pidevías (direccionales) con anticipación antes de cruzar, cambiar de carril o estacionarte.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['direccionales', 'pidevias', 'giro', 'cambio de carril'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '99',
    title: 'Posición correcta para efectuar virajes a la derecha o izquierda',
    fullText:
      'Artículo 99 del Reglamento de Tránsito: Para virar a la derecha el conductor debe situarse con anticipación en el carril derecho más próximo al bordillo; para virar a la izquierda en vías de doble sentido debe aproximarse al eje central sin invadir el carril contrario.',
    plainSummary:
      'Colócate en el carril derecho antes de cruzar a la derecha, o en el carril izquierdo antes de cruzar a la izquierda, nunca cruces atravesando carriles de golpe.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['viraje', 'giro', 'carril', 'derecha', 'izquierda'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '100',
    title: 'Prohibición de giro en "U" en lugares peligrosos',
    fullText:
      'Artículo 100 del Reglamento de Tránsito: Se prohíbe efectuar maniobras de cambio de sentido o giro en "U" en curvas, puentes, túneles, pasos a desnivel, intersecciones reguladas por semáforo cuando exista señal prohibitiva o sobre doble línea continua.',
    plainSummary:
      'No hagas giros en "U" sobre doble línea continua, puentes, túneles, curvas ni donde haya rótulo que lo prohíba.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['giro en u', 'viraje', 'linea continua', 'prohibicion'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '102',
    title: 'Prohibición de distractores visuales y pantallas al conducir',
    fullText:
      'Artículo 102 del Reglamento de Tránsito: Se prohíbe al conductor utilizar teléfonos celulares sin manos libres, pantallas de video o cualquier dispositivo que distraiga su atención visual de la vía durante la marcha del vehículo.',
    plainSummary:
      'No puedes ir viendo videos, chateando ni manipulando pantallas o celulares mientras el vehículo está en movimiento.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['celular', 'pantallas', 'distraccion', 'manos libres'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras', 'infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '104',
    title: 'Reglas para circular en marcha atrás (retroceso)',
    fullText:
      'Artículo 104 del Reglamento de Tránsito: Queda prohibido circular en marcha atrás, salvo cuando no sea posible avanzar hacia adelante o al realizar maniobras de estacionamiento, recorriendo únicamente la distancia mínima indispensable sin obstruir el tráfico.',
    plainSummary:
      'Solo puedes retroceder la distancia mínima necesaria para parquear o salir de un callejón sin salida; nunca retrocedas en autopistas o intersecciones.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['marcha atras', 'retroceso', 'reversa', 'estacionar'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '105',
    title: 'Precauciones al abrir puertas del vehículo',
    fullText:
      'Artículo 105 del Reglamento de Tránsito: Ningún conductor o pasajero debe abrir las puertas de un vehículo sin haberse cerciorado previamente de que no representa peligro o estorbo para peatones, ciclistas o motociclistas que se aproximen.',
    plainSummary:
      'Antes de abrir la puerta del carro, revisa por el espejo que no venga un motociclista, ciclista o peatón.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C'],
    keywords: ['puertas', 'motociclista', 'ciclista', 'precaucion'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '110',
    title: 'Límites máximos de velocidad en áreas urbanas',
    fullText:
      'Artículo 110 del Reglamento de Tránsito: En áreas urbanas, salvo señalización específica que indique otro límite, la velocidad máxima permitida es de 60 km/h en vías principales, 40 km/h en vías secundarias y de 25 a 30 km/h en zonas escolares, hospitalarias o de alta concentración peatonal.',
    plainSummary:
      'En ciudad el límite general es de 40 a 60 km/h según la vía, pero frente a escuelas u hospitales debes bajar a 25-30 km/h.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['velocidad', 'urbana', 'zona escolar', 'limites'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '111',
    title: 'Límites de velocidad en carreteras y autopistas',
    fullText:
      'Artículo 111 del Reglamento de Tránsito: En carreteras extraurbanas y autopistas, el límite máximo de velocidad para vehículos livianos es de 80 a 90 km/h según la señalización del tramo, y de 60 a 70 km/h para vehículos de transporte pesado y autobuses extraurbanos.',
    plainSummary:
      'En carretera abierta los carros livianos pueden ir hasta 80-90 km/h según los rótulos; el transporte pesado y buses tienen un límite menor (60-70 km/h).',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M'],
    keywords: ['velocidad', 'carretera', 'autopista', 'transporte pesado'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras', 'motocicletas-transporte-pesado'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '154',
    title: 'Lugares prohibidos para estacionar',
    fullText:
      'Artículo 154 del Reglamento de Tránsito: Queda prohibido estacionar en esquinas a menos de 5 metros de la intersección, sobre aceras, en pasos peatonales, frente a garajes o hidrantes, en rampas para personas con discapacidad, en doble fila y en zonas señalizadas con bordillo amarillo o rojo.',
    plainSummary:
      'No puedes estacionarte en línea amarilla o roja, esquinas (menos de 5 m), aceras, rampas de discapacidad, hidrantes ni bloqueando portones.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['estacionar', 'parqueo', 'linea amarilla', 'hidrante', 'esquina', 'rampas'],
    isExamRelevant: true,
    moduleSlugs: ['limites-velocidad-maniobras'],
  },

  // --- Retención de documentos, cepos y régimen de multas (Arts. 175 al 185) ---
  {
    sourceCode: 'AG-273-98',
    articleNumber: '175',
    title: 'Procedimiento para emitir boleta de remisión de multa',
    fullText:
      'Artículo 175 del Reglamento de Tránsito: Al constatar una infracción, el agente de tránsito extenderá la boleta de remisión haciendo constar lugar, fecha, hora, datos del vehículo, artículo infringido y monto de la multa.',
    plainSummary:
      'Toda multa debe constar en una boleta oficial (física o electrónica) que detalle el lugar, hora, placa y el artículo exacto de la falta.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['boleta', 'remision', 'multa', 'agente'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '176',
    title: 'Retención temporal de licencia de conducir por infracción',
    fullText:
      'Artículo 176 del Reglamento de Tránsito: La autoridad de tránsito retendrá la licencia de conducir entregando comprobante temporal cuando el conductor acumule multas sin pagar, conduzca en estado de ebriedad o esté involucrado en accidente con lesionados.',
    plainSummary:
      'Pueden retener tu licencia entregándote una boleta provisional si manejas ebrio, tienes multas acumuladas impagas o en accidentes graves.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['retencion', 'licencia', 'boleta', 'ebriedad'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '177',
    title: 'Retención de tarjeta de circulación o placas por falta grave',
    fullText:
      'Artículo 177 del Reglamento de Tránsito: Procede la retención de la tarjeta de circulación cuando el vehículo circule con fallas mecánicas graves, alteración de datos o sin calcomanía vigente.',
    plainSummary:
      'Si el vehículo tiene fallas peligrosas o documentos alterados, la autoridad puede retener la tarjeta de circulación.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['retencion', 'tarjeta de circulacion', 'documentos'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '178',
    title: 'Traslado de vehículo al predio municipal (grúa)',
    fullText:
      'Artículo 178 del Reglamento de Tránsito: Cuando el conductor abandone el vehículo en lugar prohibido obstruyendo la vía o no presente licencia ni propietario responsable, el vehículo será trasladado con grúa al predio correspondiente.',
    plainSummary:
      'Si dejas el carro obstruyendo un carril, salida de emergencia o sin nadie responsable con licencia, la grúa puede llevarlo al predio.',
    fineAmountGtq: null,
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['grua', 'predio', 'consignacion', 'abandono'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '179',
    title: 'Inmovilización de vehículos mediante cepo',
    fullText:
      'Artículo 179 del Reglamento de Tránsito: Las municipalidades delegadas podrán colocar aparatos inmovilizadores (cepos) a los vehículos estacionados en lugares prohibidos, liberándolos únicamente tras el pago de la sanción administrativa correspondiente.',
    plainSummary:
      'Si te estacionas en zona prohibida dentro de municipios con PMT, pueden colocar cepo a tu llanta hasta que pagues la multa.',
    fineAmountGtq: '500.00',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['cepo', 'inmovilizador', 'parqueo', 'pmt', 'multa'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '180',
    title: 'Infracciones sancionadas con multa de Q100.00',
    fullText:
      'Artículo 180 del Reglamento de Tránsito: Se impondrá multa de cien quetzales (Q100.00) por infracciones leves tales como circular sin portar triángulo reflectivo, extintor vigente o llanta de repuesto en buen estado, o por falta de luz en la placa trasera.',
    plainSummary:
      'Multa de Q100.00 por faltas de equipo básico: no cargar llanta de repuesto, triángulos de emergencia, extintor o tener quemada la luz de la placa.',
    fineAmountGtq: '100.00',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['multa', 'Q100', '100', 'extintor', 'triangulo', 'llanta'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '181',
    title: 'Infracciones sancionadas con multa de Q200.00',
    fullText:
      'Artículo 181 del Reglamento de Tránsito: Se impondrá multa de doscientos quetzales (Q200.00) por estacionar en lugar prohibido, no utilizar el cinturón de seguridad el conductor o los acompañantes en asientos delanteros, o circular sin portar la tarjeta de circulación.',
    plainSummary:
      'Multa de Q200.00 por no usar cinturón de seguridad, estacionar en lugar prohibido o no portar la tarjeta de circulación.',
    fineAmountGtq: '200.00',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['multa', 'Q200', '200', 'cinturon', 'estacionar', 'tarjeta'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '182',
    title: 'Infracciones sancionadas con multa de Q300.00',
    fullText:
      'Artículo 182 del Reglamento de Tránsito: Se impondrá multa de trescientos quetzales (Q300.00) por conducir con licencia vencida, no respetar la luz roja del semáforo o la señal de ALTO, o virar en "U" en lugar prohibido.',
    plainSummary:
      'Multa de Q300.00 por pasarse un semáforo en rojo, ignorar una señal de ALTO, manejar con licencia vencida o hacer giro en U prohibido.',
    fineAmountGtq: '300.00',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['multa', 'Q300', '300', 'semaforo', 'alto', 'licencia vencida'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '183',
    title: 'Infracciones sancionadas con multa de Q400.00',
    fullText:
      'Artículo 183 del Reglamento de Tránsito: Se impondrá multa de cuatrocientos quetzales (Q400.00) por conducir utilizando teléfono celular o dispositivos que distraigan la atención sin sistema de manos libres, o por circular de noche sin luces encendidas.',
    plainSummary:
      'Multa de Q400.00 por ir usando el celular en la mano mientras manejas o circular de noche con las luces apagadas.',
    fineAmountGtq: '400.00',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['multa', 'Q400', '400', 'celular', 'telefono', 'luces'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '184',
    title: 'Infracciones sancionadas con multa de Q500.00',
    fullText:
      'Artículo 184 del Reglamento de Tránsito: Se impondrá multa de quinientos quetzales (Q500.00) por circular sin haber obtenido licencia de conducir, circular sin placas de circulación, exceder los límites de velocidad establecidos o circular en sentido contrario.',
    plainSummary:
      'Multa de Q500.00 por manejar sin licencia, ir en contra de la vía, exceder el límite de velocidad o circular sin placas.',
    fineAmountGtq: '500.00',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['multa', 'Q500', '500', 'velocidad', 'sin licencia', 'placas', 'contra la via'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones', 'limites-velocidad-maniobras'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '184.4',
    title: 'Multa de Q500 por conducir motocicleta sin casco protector',
    fullText:
      'Artículo 184 numeral 4 del Reglamento de Tránsito: Se impondrá multa de quinientos quetzales (Q500.00) al conductor o acompañante de motocicleta que circule en la vía pública sin portar el casco protector debidamente colocado y abrochado.',
    plainSummary:
      'Manejar moto sin casco (tú o tu acompañante) tiene una multa de Q500.00.',
    fineAmountGtq: '500.00',
    applicableLicenses: ['M'],
    keywords: ['casco', 'moto', 'motocicleta', 'multa', 'Q500', '500'],
    isExamRelevant: true,
    moduleSlugs: ['motocicletas-transporte-pesado', 'infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '184 Bis',
    title: 'Multa de Q1,000.00 por competencias ilegales (carreras) o evasión',
    fullText:
      'Artículo 184 Bis del Reglamento de Tránsito: Se sancionará con multa de mil quetzales (Q1,000.00) a quien participe en competencias de velocidad no autorizadas en la vía pública o evada deliberadamente un control de autoridad de tránsito.',
    plainSummary:
      'Hacer carreras clandestinas en la calle o darse a la fuga en un retén tiene una multa de Q1,000.00.',
    fineAmountGtq: '1000.00',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['multa', 'Q1000', '1000', 'carreras', 'evasion', 'reten'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '184 Ter',
    title: 'Multas especiales por obstrucción deliberada o daño a señalización',
    fullText:
      'Artículo 184 Ter del Reglamento de Tránsito: Se sancionará con multa de mil quetzales (Q1,000.00) a quien destruya, dañe, altere o retire señales de tránsito o semáforos, sin perjuicio del pago de los daños causados.',
    plainSummary:
      'Dañar o quitar señales de tránsito o semáforos conlleva multa de Q1,000.00 además de pagar la reparación.',
    fineAmountGtq: '1000.00',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['multa', 'Q1000', 'senales', 'semaforo', 'dano'],
    isExamRelevant: true,
    moduleSlugs: ['infracciones-multas-retenciones', 'senalizacion-y-prioridad'],
  },
  {
    sourceCode: 'AG-273-98',
    articleNumber: '185',
    title: 'Multas graves de Q5,000 a Q25,000 por conducción en estado de ebriedad',
    fullText:
      'Artículo 185 del Reglamento de Tránsito: Conducir bajo influencia de alcohol o estupefacientes conlleva multas severas que inician en cinco mil quetzales (Q5,000.00) y pueden alcanzar hasta veinticinco mil quetzales (Q25,000.00) según reincidencia, tipo de transporte (particular o colectivo/carga) y si se produjeron daños o lesiones, además de la suspensión o cancelación de la licencia.',
    plainSummary:
      'Manejar bajo efectos de alcohol tiene multas desde Q5,000.00 hasta Q25,000.00 (más altas para transporte colectivo o reincidencia) y suspensión de licencia.',
    fineAmountGtq: '5000.00',
    applicableLicenses: ['A', 'B', 'C', 'M', 'E'],
    keywords: ['alcohol', 'ebriedad', 'multa', 'Q5000', '5000', 'suspension licencia'],
    isExamRelevant: true,
    moduleSlugs: ['alcohol-accidentes-responsabilidad', 'infracciones-multas-retenciones'],
  },

  // ============================================================================
  // DISPOSICIONES MUNICIPALES (EMETRA GUATEMALA)
  // ============================================================================
  {
    sourceCode: 'MUN-GUA',
    articleNumber: '12',
    title: 'Uso de inmovilizador vehicular (cepo) en Ciudad de Guatemala',
    fullText:
      'Disposición Municipal de EMETRA (Ciudad de Guatemala): Los vehículos estacionados en lugares prohibidos, sobre aceras, áreas verdes, paradas de Transmetro o zonas señalizadas con bordillo amarillo/rojo podrán ser sancionados con la colocación de un inmovilizador vehicular (cepo). El retiro del cepo requiere el pago de la multa municipal correspondiente.',
    plainSummary:
      'Si dejas el carro mal parqueado en la Ciudad de Guatemala (acera, línea amarilla/roja o parada de bus), EMETRA puede ponerle cepo y debes pagar Q500.00 para que lo retiren.',
    fineAmountGtq: '500.00',
    applicableLicenses: ['A', 'B', 'C', 'M'],
    keywords: ['cepo', 'inmovilizador', 'emetra', 'guatemala', 'parqueo', 'Q500'],
    isExamRelevant: false,
    moduleSlugs: ['infracciones-multas-retenciones'],
  },
];
