const MUNIS_POR_DEPTO = [
  17, 8, 16, 16, 14, 14, 19, 8, 24, 21, 9,
  30, 33, 21, 8, 17, 14, 5, 11, 11, 7, 17,
];

export interface CuiValidationResult {
  valid: boolean;
  reason?: string;
}

/**
 * Valida un CUI / DPI guatemalteco (13 dígitos, código de departamento/municipio y dígito verificador Módulo 11).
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
      reason: 'El código de departamento del DPI no es válido (01–22).',
    };
  }

  const maxMuni = MUNIS_POR_DEPTO[depto - 1];
  if (muni < 1 || muni > maxMuni) {
    return {
      valid: false,
      reason: 'El código de municipio del DPI no es válido.',
    };
  }

  const numero = cui.slice(0, 8);
  const verificador = Number.parseInt(cui.slice(8, 9), 10);

  let suma = 0;
  for (let i = 0; i < 8; i += 1) {
    suma += Number.parseInt(numero[i], 10) * (i + 2);
  }

  if (suma % 11 !== verificador) {
    return {
      valid: false,
      reason: 'El número de DPI no es válido (dígito verificador incorrecto).',
    };
  }

  return { valid: true };
}

