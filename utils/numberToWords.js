/**
 * Traductor de Números a Letras en Español (1-1000)
 * ================================================
 * Implementación 100% local, sin APIs externas.
 * 
 * Estrategia de conversión:
 * - 1-15:    Lookup directo
 * - 16-19:   "dieci" + unidad
 * - 20:      "veinte"
 * - 21-29:   "veinti" + unidad
 * - 30-99:   decena + " y " + unidad
 * - 100:     "cien"
 * - 101-199: "ciento " + resto
 * - 200-999: centena + " " + resto
 * - 1000:    "mil"
 */

const UNIDADES = [
  '', 'uno', 'dos', 'tres', 'cuatro', 'cinco',
  'seis', 'siete', 'ocho', 'nueve', 'diez',
  'once', 'doce', 'trece', 'catorce', 'quince',
];

const DIECIS = [
  'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
];

const VEINTIS = [
  'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro',
  'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho',
  'veintinueve',
];

const DECENAS = [
  '', 'diez', 'veinte', 'treinta', 'cuarenta', 'cincuenta',
  'sesenta', 'setenta', 'ochenta', 'noventa',
];

const CENTENAS = [
  '', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos',
  'quinientos', 'seiscientos', 'setecientos', 'ochocientos',
  'novecientos',
];

/**
 * Convierte un número entero (1-1000) a su representación en letras en español.
 * @param {number} numero - Número entero entre 1 y 1000
 * @returns {{ success: boolean, texto: string, error?: string }}
 */
export function numberToWords(numero) {
  // Validaciones
  if (numero === undefined || numero === null || numero === '') {
    return { success: false, texto: '', error: 'Por favor ingrese un número' };
  }

  const num = parseInt(numero, 10);

  if (isNaN(num)) {
    return { success: false, texto: '', error: 'Ingrese un número válido' };
  }

  if (num < 1 || num > 1000) {
    return { success: false, texto: '', error: 'El número debe estar entre 1 y 1000' };
  }

  // Caso especial: mil
  if (num === 1000) {
    return { success: true, texto: 'mil' };
  }

  const resultado = convertir(num);
  return { success: true, texto: resultado };
}

/**
 * Función interna de conversión recursiva
 */
function convertir(num) {
  if (num <= 0) return '';

  // 1-15: lookup directo
  if (num <= 15) {
    return UNIDADES[num];
  }

  // 16-19: dieciséis, diecisiete, dieciocho, diecinueve
  if (num <= 19) {
    return DIECIS[num - 16];
  }

  // 20: veinte
  if (num === 20) {
    return 'veinte';
  }

  // 21-29: veintiuno, veintidós, etc.
  if (num <= 29) {
    return VEINTIS[num - 21];
  }

  // 30-99: decena + " y " + unidad
  if (num <= 99) {
    const decena = Math.floor(num / 10);
    const unidad = num % 10;
    if (unidad === 0) {
      return DECENAS[decena];
    }
    return `${DECENAS[decena]} y ${UNIDADES[unidad]}`;
  }

  // 100: cien
  if (num === 100) {
    return 'cien';
  }

  // 101-999: centena + resto
  if (num <= 999) {
    const centena = Math.floor(num / 100);
    const resto = num % 100;
    if (resto === 0) {
      return CENTENAS[centena];
    }
    return `${CENTENAS[centena]} ${convertir(resto)}`;
  }

  return '';
}

export default numberToWords;
