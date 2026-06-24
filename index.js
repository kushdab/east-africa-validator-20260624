/**
 * East Africa Phone Validator & Formatter
 * Supports: Kenya (KE), Tanzania (TZ), Uganda (UG), Rwanda (RW)
 */

const COUNTRY_DATA = {
  KE: { name: 'Kenya', code: '254', regex: /^(?:254|0)?(7|1)\d{8}$/, length: 9 },
  TZ: { name: 'Tanzania', code: '255', regex: /^(?:255|0)?[67]\d{8}$/, length: 9 },
  UG: { name: 'Uganda', code: '256', regex: /^(?:256|0)?(?:7|2)\d{8}$/, length: 9 },
  RW: { name: 'Rwanda', code: '250', regex: /^(?:250|0)?7[2389]\d{7}$/, length: 9 }
};

class EastAfricaValidator {
  /**
   * Cleans input to digits only
   */
  _clean(number) {
    return String(number).replace(/\D/g, '');
  }

  /**
   * Normalizes number to 9-digit local format (without leading 0 or country code)
   */
  _normalize(number, countryCode) {
    const cleaned = this._clean(number);
    const meta = COUNTRY_DATA[countryCode];
    if (!meta) return null;

    if (cleaned.startsWith(meta.code)) {
      return cleaned.slice(meta.code.length);
    }
    if (cleaned.startsWith('0') && cleaned.length === meta.length + 1) {
      return cleaned.slice(1);
    }
    return cleaned.length === meta.length ? cleaned : null;
  }

  /**
   * Validates if a number belongs to a specific country
   */
  isValid(number, countryCode) {
    const meta = COUNTRY_DATA[countryCode.toUpperCase()];
    if (!meta) return false;
    const cleaned = this._clean(number);
    return meta.regex.test(cleaned);
  }

  /**
   * Detects the country of a given phone number
   */
  detectCountry(number) {
    const cleaned = this._clean(number);
    for (const [iso, meta] of Object.entries(COUNTRY_DATA)) {
      if (meta.regex.test(cleaned)) {
        return { iso, ...meta };
      }
    }
    return null;
  }

  /**
   * Formats a number to E.164 (+254...) or Local format
   */
  format(number, countryCode, formatType = 'E164') {
    const iso = countryCode.toUpperCase();
    if (!this.isValid(number, iso)) return null;

    const local = this._normalize(number, iso);
    const meta = COUNTRY_DATA[iso];

    switch (formatType.toUpperCase()) {
      case 'E164':
        return `+${meta.code}${local}`;
      case 'INTERNATIONAL':
        return `+${meta.code} ${local.slice(0, 3)} ${local.slice(3)}`;
      case 'LOCAL':
        return `0${local}`;
      default:
        return local;
    }
  }

  /**
   * Returns list of supported countries
   */
  getSupportedCountries() {
    return Object.keys(COUNTRY_DATA);
  }
}

module.exports = new EastAfricaValidator();