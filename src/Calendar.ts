export type NameStyle = 'long' | 'short' | 'narrow'
export type NumericNameStyle = 'numeric' | '2-digit'

export default class Calendar {
  /**
   * Get an array of strings representing the days of the week. Monday based.
   * @param {string} locale A string with a BCP 47 language tag. The runtime's default locale is used when undefined is passed or when the specified locale identifier is unsupported.
   * @param {NameStyle} style The representation of the weekday. Possible values are: "long", "short", "narrow". Default is "long".
   * @returns {string[]} The array with the days of the week
   */
  getDayOfWeekNames (locale?: string, style: NameStyle = 'long'): string[] {
    this.#validateNameStyle(style)
    const formatter = new Intl.DateTimeFormat(locale, { weekday: style, timeZone: 'UTC' })
    // 5 January 2026 is a Monday, so the array starts with Monday
    return Array.from({ length: 7 }, (_, i) => formatter.format(new Date(Date.UTC(2026, 0, 5 + i))))
  }

  #validateNameStyle (style: NameStyle): style is NameStyle {
    const isNameStyle = this.#isNameStyle(style)
    if (!isNameStyle) {
      throw new RangeError(`Value ${style} out of range for getDayOfWeekNames style parameter`)
    }
    return isNameStyle
  }

  #isNameStyle (style: string): boolean {
    return this.#stringsAreEqual((style as NameStyle), 'long')
      || this.#stringsAreEqual((style as NameStyle), 'short')
      || this.#stringsAreEqual((style as NameStyle), 'narrow')
  }

  #stringsAreEqual (str1: string, str2: string): boolean {
    return str1.localeCompare(str2, 'en', { sensitivity: 'case' }) === 0
  }

  /**
   * Get an array of strings representing the months.
   * @param {string} locale A string with a BCP 47 language tag. The runtime's default locale is used when undefined is passed or when the specified locale identifier is unsupported.
   * @param {NameStyle} style The representation of the month. Possible values are: "long", "short", "narrow". Default is "long".
   * @returns {string[]} The array with the months.
   */
  getMonthNames (locale?: string, style: NameStyle | NumericNameStyle = 'long'): string[] {
    this.#validateMonthStyle(style)
    const formatter = new Intl.DateTimeFormat(locale, { month: style, timeZone: 'UTC' })
    return Array.from({ length: 12 }, (_, i) => formatter.format(new Date(Date.UTC(2026, i, 1))))
  }

  #validateMonthStyle (style: NameStyle | NumericNameStyle) {
    const isNameStyle = this.#isNameStyle(style)
    const isNumericStyle = this.#isNumericStyle(style)
    if (!(isNameStyle || isNumericStyle)) {
      throw new RangeError(`Value ${style} out of range for getMonthNames style parameter`)
    }
  }

  #isNumericStyle (style: string): boolean {
    return this.#stringsAreEqual((style as NumericNameStyle), 'numeric')
      || this.#stringsAreEqual((style as NumericNameStyle), '2-digit')
  }

  /**
   * Convert the Sunday based number representing the day of the week to Monday based,
   * i.e. from 0 represents Sunday to 0 represents Monday.
   * @param {number} sundayBasedDay The day of the week, where 0 represents Sunday as in Date.getDay().
   * @returns {number} The day of the week where 0 represents Monday.
   * @throws {RangeError} Throws for numbers outside of range [0, 6].
   */
  toMondayBasedDayOfWeek (sundayBasedDay: number): number {
    this.#validateNumberIsInRange(sundayBasedDay, 0, 6)
    return (sundayBasedDay + 6) % 7
  }

  #validateNumberIsInRange (num: number, start: number, end: number) {
    if (!(num >= start && num <= end)) {
      throw new RangeError(`The argument must be between ${start} and ${end}.`)
    }
  }
}
