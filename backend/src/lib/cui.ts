const MUNIS_POR_DEPTO = [
  17, // 01 Guatemala
  8,  // 02 El Progreso
  16, // 03 Sacatepéquez
  16, // 04 Chimaltenango
  14, // 05 Escuintla
  14, // 06 Santa Rosa
  19, // 07 Sololá
  8,  // 08 Totonicapán
  24, // 09 Quetzaltenango
  21, // 10 Suchitepéquez
  9,  // 11 Retalhuleu
  30, // 12 San Marcos
  33, // 13 Huehuetenango
  21, // 14 Quiché
  8,  // 15 Baja Verapaz
  17, // 16 Alta Verapaz
  14, // 17 Petén
  5,  // 18 Izabal
  11, // 19 Zacapa
  11, // 20 Chiquimula
  7,  // 21 Jalapa
  17, // 22 Jutiapa
];

export interface CuiValidationResult {
  valid: boolean;
  reason?: string;
}

/**
 * Valida un CUI / DPI guatemalteco:
 * 1) Exactamente 13 dígitos numéricos.
 * 2) Código de departamento (01-22) y municipio válido según RENAP.
 * 3) Dígito verificador (posición 9) mediante algoritmo Módulo 11.
 */
export function validateGuatemalaCui(rawCui: string): CuiValidationResult {
  const cui = rawCui.trim();

  if (!/^\d{13}$/.test(cui)) {
    return {
      valid: false,
      reason: 'El CUI / DPI debe tener exactamente 13 dígitos numéricos.',
    };
  }

  const depto = Number.parseInt(cui.slice(9, 11), 10);
  const muni = Number.parseInt(cui.slice(11, 13), 10);

  if (depto < 1 || depto > MUNIS_POR_DEPTO.length) {
    return {
      valid: false,
      reason: 'El código de departamento en el DPI no es válido (debe estar entre 01 y 22).',
    };
  }

  const maxMuni = MUNIS_POR_DEPTO[depto - 1];
  if (muni < 1 || muni > maxMuni) {
    return {
      valid: false,
      reason: 'El código de municipio en el DPI no corresponde a un municipio válido.',
    };
  }

  const numero = cui.slice(0, 8);
  const verificador = Number.parseInt(cui.slice(8, 9), 10);

  let suma = 0;
  for (let i = 0; i < 8; i += 1) {
    suma += Number.parseInt(numero[i], 10) * (i + 2);
  }

  const modulo = suma % 11;
  if (modulo !== verificador) {
    return {
      valid: false,
      reason: 'El número de DPI / CUI no es válido (dígito verificador incorrecto).',
    };
  }

  return { valid: true };
}

