

import type { Timezone, Timeslot } from './api';

//Convert a UTC date to a specific timezone using the offset
export function convertToTimezone(utcDate: Date, offset: number): Date {
  // Get UTC time components
  const utcTime = utcDate.getTime();
  
  // Calculate the offset in milliseconds (offset is in hours)
  const offsetMs = offset * 60 * 60 * 1000;
  
  // Create a new date with the offset applied
  // This creates a date that, when displayed in UTC, shows the converted time
  const localTime = new Date(utcTime + offsetMs);
  
  return localTime;
}

//Format a date to a readable string (for UTC dates)
export function formatDateTime(date: Date, includeSeconds: boolean = false): string {
  const hours = date.getUTCHours().toString().padStart(2, '0');
  const minutes = date.getUTCMinutes().toString().padStart(2, '0');
  const seconds = date.getUTCSeconds().toString().padStart(2, '0');
  
  if (includeSeconds) {
    return `${hours}:${minutes}:${seconds}`;
  }
  return `${hours}:${minutes}`;
}

//Format a converted date (already adjusted for timezone offset)
export function formatConvertedDateTime(date: Date, includeSeconds: boolean = false): string {
  // The date object already has the offset applied, so UTC methods give us the converted time
  const hours = date.getUTCHours().toString().padStart(2, '0');
  const minutes = date.getUTCMinutes().toString().padStart(2, '0');
  const seconds = date.getUTCSeconds().toString().padStart(2, '0');
  
  if (includeSeconds) {
    return `${hours}:${minutes}:${seconds}`;
  }
  return `${hours}:${minutes}`;
}

//Format a date with timezone information (for UTC)
export function formatDateTimeWithTimezone(date: Date, timezoneName: string): string {
  const year = date.getUTCFullYear();
  const month = (date.getUTCMonth() + 1).toString().padStart(2, '0');
  const day = date.getUTCDate().toString().padStart(2, '0');
  const hours = date.getUTCHours().toString().padStart(2, '0');
  const minutes = date.getUTCMinutes().toString().padStart(2, '0');
  
  return `${year}-${month}-${day} ${hours}:${minutes} UTC`;
}

//Format a converted date with timezone information
export function formatConvertedDateTimeWithTimezone(date: Date, timezoneName: string): string {
  const year = date.getUTCFullYear();
  const month = (date.getUTCMonth() + 1).toString().padStart(2, '0');
  const day = date.getUTCDate().toString().padStart(2, '0');
  const hours = date.getUTCHours().toString().padStart(2, '0');
  const minutes = date.getUTCMinutes().toString().padStart(2, '0');
  
  return `${year}-${month}-${day} ${hours}:${minutes} ${timezoneName}`;
}

//Convert timeslots to a specific timezone
export function convertTimeslots(
  timeslots: Timeslot[],
  timezone: Timezone | null
): Array<{ original: Date; converted: Date; timeslot: Timeslot }> {
  if (!timezone) {
    // Return UTC timeslots if no timezone is selected
    return timeslots.map((ts) => {
      const date = typeof ts.slot === 'string' ? new Date(ts.slot) : ts.slot;
      return {
        original: date,
        converted: date,
        timeslot: ts,
      };
    });
  }

  return timeslots.map((ts) => {
    const utcDate = typeof ts.slot === 'string' ? new Date(ts.slot) : ts.slot;
    const convertedDate = convertToTimezone(utcDate, timezone.offset);
    
    return {
      original: utcDate,
      converted: convertedDate,
      timeslot: ts,
    };
  });
}

