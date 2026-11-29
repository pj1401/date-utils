import { describe, expect, test } from '@jest/globals'

describe('Calendar', () => {
  describe('toMondayBasedDayOfWeek', () => {
    test('Monday, 19 Oct 2026', () => {
      const date = new Date(2026, 9, 19)
      const sundayBasedDay = date.getDay()
      const calendar = new Calendar()
      const mondayBasedDay = calendar.toMondayBasedDayOfWeek(sundayBasedDay)
      expect(mondayBasedDay).toEqual(0)
    })
  })
})
