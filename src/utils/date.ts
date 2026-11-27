/**
 * Helpers to format js dates
 */

const pad = (n: number): string => (n < 10 ? `0${n}` : `${n}`);

const DateUtils = {
  /** dd-mm-yyyy */
  toEuropean: (date: Date): string =>
    [pad(date.getDate()), pad(date.getMonth() + 1), date.getFullYear()].join(
      '-'
    ),
  /** yyyy-mm-dd */
  toAmerican: (date: Date): string =>
    [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join(
      '-'
    ),
};

export default DateUtils;
