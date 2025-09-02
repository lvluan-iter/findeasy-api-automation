import {
  format,
  parse,
  parseISO,
  addDays,
  addHours,
  addMinutes,
  subDays,
  subHours,
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  isBefore,
  isAfter,
  isEqual,
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth
} from 'date-fns';

import {toZonedTime, fromZonedTime} from 'date-fns-tz';

export default class DateTimeUtil {
  /**
   * Format date to string with given pattern
   */
  public static formatDate(date: Date, pattern: string = 'yyyy-MM-dd'): string {
    return format(date, pattern);
  }

  /**
   * Parse string to Date with given pattern
   */
  public static parseDate(dateStr: string, pattern: string, referenceDate: Date = new Date()): Date {
    return parse(dateStr, pattern, referenceDate);
  }

  /**
   * Parse ISO string (e.g., "2025-08-31T10:00:00Z") to Date
   */
  public static parseISO(dateStr: string): Date {
    return parseISO(dateStr);
  }

  /**
   * Add / Subtract utilities
   */
  public static addDays(date: Date, days: number): Date {
    return addDays(date, days);
  }

  public static addHours(date: Date, hours: number): Date {
    return addHours(date, hours);
  }

  public static addMinutes(date: Date, minutes: number): Date {
    return addMinutes(date, minutes);
  }

  public static subDays(date: Date, days: number): Date {
    return subDays(date, days);
  }

  public static subHours(date: Date, hours: number): Date {
    return subHours(date, hours);
  }

  /**
   * Difference utilities
   */
  public static diffInDays(date1: Date, date2: Date): number {
    return differenceInDays(date1, date2);
  }

  public static diffInHours(date1: Date, date2: Date): number {
    return differenceInHours(date1, date2);
  }

  public static diffInMinutes(date1: Date, date2: Date): number {
    return differenceInMinutes(date1, date2);
  }

  /**
   * Comparison utilities
   */
  public static isBefore(date1: Date, date2: Date): boolean {
    return isBefore(date1, date2);
  }

  public static isAfter(date1: Date, date2: Date): boolean {
    return isAfter(date1, date2);
  }

  public static isEqual(date1: Date, date2: Date): boolean {
    return isEqual(date1, date2);
  }

  /**
   * Start / End of periods
   */
  public static startOfDay(date: Date): Date {
    return startOfDay(date);
  }

  public static endOfDay(date: Date): Date {
    return endOfDay(date);
  }

  public static startOfWeek(date: Date): Date {
    return startOfWeek(date, {weekStartsOn: 1}); // Monday
  }

  public static endOfWeek(date: Date): Date {
    return endOfWeek(date, {weekStartsOn: 1});
  }

  public static startOfMonth(date: Date): Date {
    return startOfMonth(date);
  }

  public static endOfMonth(date: Date): Date {
    return endOfMonth(date);
  }

  /**
   * Timezone conversion
   */
  public static toTimeZone(date: Date, timeZone: string): Date {
    return toZonedTime(date, timeZone);
  }

  public static fromTimeZone(date: Date, timeZone: string): Date {
    return fromZonedTime(date, timeZone);
  }

  /**
   * Get current date/time
   */
  public static now(): Date {
    return new Date();
  }
}
