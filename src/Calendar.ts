export default class Calendar {
  getDaysOfWeekNames () {
    throw new Error('Method not implemented.')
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
