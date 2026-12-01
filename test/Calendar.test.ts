import { describe, expect, test } from '@jest/globals'
import Calendar from '../src/Calendar.js'

describe('Calendar', () => {
  describe('toMondayBasedDayOfWeek', () => {
    test('Monday, 19 Oct 2026', () => {
      const date = new Date(2026, 9, 19)
      const sundayBasedDay = date.getDay()
      const calendar = new Calendar()
      const mondayBasedDay = calendar.toMondayBasedDayOfWeek(sundayBasedDay)
      expect(mondayBasedDay).toEqual(0)
    })
    test('Sunday, 1 Nov 2026', () => {
      const date = new Date(2026, 10, 1)
      const sundayBasedDay = date.getDay()
      const calendar = new Calendar()
      const mondayBasedDay = calendar.toMondayBasedDayOfWeek(sundayBasedDay)
      expect(mondayBasedDay).toEqual(6)
    })
    test('Friday, 1 Jan 2027', () => {
      const date = new Date(2027, 0, 1)
      const sundayBasedDay = date.getDay()
      const calendar = new Calendar()
      const mondayBasedDay = calendar.toMondayBasedDayOfWeek(sundayBasedDay)
      expect(mondayBasedDay).toEqual(4)
    })
    test('Throws RangeError for number outside of range [0, 6]', () => {
      const calendar = new Calendar()
      expect(() => calendar.toMondayBasedDayOfWeek(7)).toThrow(RangeError)
      expect(() => calendar.toMondayBasedDayOfWeek(7)).toThrow('The argument must be between 0 and 6.')
      expect(() => calendar.toMondayBasedDayOfWeek(-1)).toThrow(RangeError)
    })
  })

  describe('getDayOfWeekNames', () => {
    test('en-GB', () => {
      const calendar = new Calendar()
      const expectedNames = [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ]
      expect(calendar.getDayOfWeekNames('en-GB')).toEqual(expectedNames)
      expect(calendar.getDayOfWeekNames('en-GB', 'short')).toEqual(expectedNames.map((name) => name.slice(0, 3)))
      expect(calendar.getDayOfWeekNames('en-GB', 'narrow')).toEqual(expectedNames.map((name) => name.slice(0, 1)))
    })
    test('Throws RangeError for unsupported style', () => {
      const calendar = new Calendar()
      const unsupportedStyle = 'notAStyle'
      // @ts-expect-error Testing type guarding.
      expect(() => calendar.getDayOfWeekNames('sv-SE', unsupportedStyle)).toThrow(RangeError)
      // @ts-expect-error Testing type guarding.
      expect(() => calendar.getDayOfWeekNames('sv-SE', unsupportedStyle)).toThrow(`Value ${unsupportedStyle} out of range for getDayOfWeekNames style parameter`)
    })
    test('Throws error for style in upper case', () => {
      const calendar = new Calendar()
      const unsupportedStyle = 'SHORT'
      // @ts-expect-error Testing type guarding.
      expect(() => calendar.getDayOfWeekNames('sv-SE', unsupportedStyle)).toThrow(RangeError)
      // @ts-expect-error Testing type guarding.
      expect(() => calendar.getDayOfWeekNames('sv-SE', unsupportedStyle)).toThrow(`Value ${unsupportedStyle} out of range for getDayOfWeekNames style parameter`)
    })
    test('Throws error for invalid locale', () => {
      const calendar = new Calendar()
      expect(() => calendar.getDayOfWeekNames('isThisValidLocale?')).toThrow(RangeError)
    })
  })

  describe('getMonthNames', () => {
    test('en-GB', () => {
      const calendar = new Calendar()
      const expectedNames = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ]
      expect(calendar.getMonthNames('en-GB')).toEqual(expectedNames)
      expect(calendar.getMonthNames('en-GB', 'narrow')).toEqual(expectedNames.map((name) => name.slice(0, 1)))
    })
    test('Numeric styles', () => {
      const calendar = new Calendar()
      const expectedNames = [
        '01',
        '02',
        '03',
        '04',
        '05',
        '06',
        '07',
        '08',
        '09',
        '10',
        '11',
        '12',
      ]
      expect(calendar.getMonthNames('en-GB', '2-digit')).toEqual(expectedNames)
    })
    test('Throws RangeError for unsupported style', () => {
      const calendar = new Calendar()
      const unsupportedStyle = '1'
      // @ts-expect-error Testing type guarding.
      expect(() => calendar.getMonthNames('sv-SE', unsupportedStyle)).toThrow(RangeError)
      // @ts-expect-error Testing type guarding.
      expect(() => calendar.getMonthNames('sv-SE', unsupportedStyle)).toThrow(`Value ${unsupportedStyle} out of range for getMonthNames style parameter`)
    })
  })
})
