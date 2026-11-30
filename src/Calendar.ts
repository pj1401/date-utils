export default class Calendar {
  /**
   * Convert the Sunday based number representing the day of the week to Monday based,
   * i.e. from 0 represents Sunday to 0 represents Monday.
   * @param {number} sundayBasedDay The day of the week, where 0 represents Sunday as in Date.getDay().
   * @returns {number} The day of the week where 0 represents Monday.
   */
  toMondayBasedDayOfWeek (sundayBasedDay: number): number {
    return (sundayBasedDay + 6) % 7
  }
}
