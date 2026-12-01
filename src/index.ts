import Calendar, { NameStyle, NumericNameStyle } from './Calendar.js'
import DateUtil from './DateUtil.js'

/**
 * Get the number of days in the month, depending on the year.
 * @param {number} year The year the month is in.
 * @param {number} month The number representing the month. Zero-based, 0 represents January.
 * @returns {number} A number representing the last day in the month.
 */
function getDaysInMonth (year: number, month: number): number {
  const dateUtil = new DateUtil()
  return dateUtil.getDaysInMonth(year, month)
}

/**
 * Get the day of the week represented by a number. 0 represents Sunday.
 * @param {number} year The year the month is in.
 * @param {number} month The number representing the month. Zero-based, 0 represents January.
 * @returns {number} A number representing the day of the week.
 */
function getFirstDayOfMonth (year: number, month: number): number {
  const dateUtil = new DateUtil()
  return dateUtil.getFirstDayOfMonth(year, month)
}

/**
 * Get a number sequence representing the days in a month
 * @param {number} year The year the month is in.
 * @param {number} month The number representing the month. Zero-based, 0 represents January.
 * @returns {number[]} A sequence of numbers representing the days in the month.
 */
function getMonthDays (year: number, month: number): number[] {
  const dateUtil = new DateUtil()
  return dateUtil.getMonthDays(year, month)
}

/**
 * Get an array of strings representing the days of the week. Monday based.
 * @param {string} locale A string with a BCP 47 language tag. The runtime's default locale is used when undefined is passed or when the specified locale identifier is unsupported.
 * @param {NameStyle} style The representation of the weekday. Possible values are: "long", "short", "narrow". Default is "long".
 * @returns {string[]} The array with the days of the week
 */
function getDayOfWeekNames (locale?: string, style: NameStyle = 'long'): string[] {
  const calendar = new Calendar()
  return calendar.getDayOfWeekNames(locale, style)
}

/**
 * Get an array of strings representing the months.
 * @param {string} locale A string with a BCP 47 language tag. The runtime's default locale is used when undefined is passed or when the specified locale identifier is unsupported.
 * @param {NameStyle} style The representation of the month. Possible values are: "long", "short", "narrow". Default is "long".
 * @returns {string[]} The array with the months.
 */
function getMonthNames (locale?: string, style: NameStyle | NumericNameStyle = 'long'): string[] {
  const calendar = new Calendar()
  return calendar.getMonthNames(locale, style)
}

/**
 * Convert the Sunday based number representing the day of the week to Monday based,
 * i.e. from 0 represents Sunday to 0 represents Monday.
 * @param {number} sundayBasedDay The day of the week, where 0 represents Sunday as in Date.getDay().
 * @returns {number} The day of the week where 0 represents Monday.
 * @throws {RangeError} Throws for numbers outside of range [0, 6].
 */
function toMondayBasedDayOfWeek (sundayBasedDay: number): number {
  const calendar = new Calendar()
  return calendar.toMondayBasedDayOfWeek(sundayBasedDay)
}

export {
  DateUtil,
  getDaysInMonth,
  getFirstDayOfMonth,
  getMonthDays,
  getDayOfWeekNames,
  getMonthNames,
  toMondayBasedDayOfWeek,
}
