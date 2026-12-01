type NameStyle = 'long' | 'short' | 'narrow'

export default class Calendar {
  getDayOfWeekNames (locale?: string, style: NameStyle = 'long') {
    this.#isNameStyle(style)
    const formatter = new Intl.DateTimeFormat(locale, { weekday: style, timeZone: 'UTC' })
    // 5 January 2026 is a Monday, so the array starts with Monday
    return Array.from({ length: 7 }, (_, i) => formatter.format(new Date(Date.UTC(2026, 0, 5 + i))))
  }

  #isNameStyle (style: NameStyle): style is NameStyle {
    if (!(this.#stringsAreEqual((style as NameStyle), 'long') || this.#stringsAreEqual((style as NameStyle), 'short') || this.#stringsAreEqual((style as NameStyle), 'narrow'))) {
      throw new RangeError(`Value ${style} out of range for getDayOfWeekNames style parameter`)
    }
    return (this.#stringsAreEqual((style as NameStyle), 'long') || this.#stringsAreEqual((style as NameStyle), 'short') || this.#stringsAreEqual((style as NameStyle), 'narrow'))
  }

  #stringsAreEqual (str1: string, str2: string) {
    return str1.localeCompare(str2, 'en', { sensitivity: 'base' }) === 0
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
