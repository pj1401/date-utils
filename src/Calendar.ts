type NameStyle = 'long' | 'short' | 'narrow'

export default class Calendar {
  getDayOfWeekNames (locale?: string, style: NameStyle = 'long') {
    const formatter = new Intl.DateTimeFormat(locale, { weekday: style, timeZone: 'UTC' })
    // 5 January 2026 is a Monday, so the array starts with Monday
    return Array.from({ length: 7 }, (_, i) => formatter.format(new Date(Date.UTC(2026, 0, 5 + i))))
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
