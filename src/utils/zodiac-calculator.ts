import type { ZodiacSign } from '../constants/zodiac-signs';

/**
 * Return zodiac sign by day and month (1-12)
 */
function ZodiacCalculator(day: number, month: number): ZodiacSign {
  if ((month === 12 && day >= 22) || (month === 1 && day <= 20)) {
    return 'Capricorn';
  }
  if ((month === 1 && day >= 21) || (month === 2 && day <= 19)) {
    return 'Aquarius';
  }
  if ((month === 2 && day >= 20) || (month === 3 && day <= 20)) {
    return 'Pisces';
  }
  if ((month === 3 && day >= 21) || (month === 4 && day <= 20)) {
    return 'Aries';
  }
  if ((month === 4 && day >= 21) || (month === 5 && day <= 21)) {
    return 'Taurus';
  }
  if ((month === 5 && day >= 22) || (month === 6 && day <= 22)) {
    return 'Gemini';
  }
  if ((month === 6 && day >= 23) || (month === 7 && day <= 23)) {
    return 'Cancer';
  }
  if ((month === 7 && day >= 24) || (month === 8 && day <= 23)) {
    return 'Leo';
  }
  if ((month === 8 && day >= 24) || (month === 9 && day <= 23)) {
    return 'Virgo';
  }
  if ((month === 9 && day >= 24) || (month === 10 && day <= 23)) {
    return 'Libra';
  }
  if ((month === 10 && day >= 24) || (month === 11 && day <= 22)) {
    return 'Scorpio';
  }
  return 'Sagittarius';
}

export default ZodiacCalculator;
