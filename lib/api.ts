// API utility functions for backend integration

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
console.log(API_BASE_URL,"lllllllllll");
export interface Timezone {
  _id?: string;
  id: string;
  name: string;
  offset: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Timeslot {
  _id?: string;
  slot: Date | string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  statusCode: number;
}

// Fetch all timezones
export async function fetchTimezones(): Promise<Timezone[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/timezones`);
    const data: ApiResponse<Timezone[]> = await response.json();
    
    if (!data.success || !data.data) {
      throw new Error(data.error || 'Failed to fetch timezones');
    }
    
    return data.data;
  } catch (error) {
    console.error('Error fetching timezones:', error);
    throw error;
  }
}

// Fetch all timeslots
export async function fetchTimeslots(): Promise<Timeslot[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/timeslots`);
    const data: ApiResponse<Timeslot[]> = await response.json();
    
    if (!data.success || !data.data) {
      throw new Error(data.error || 'Failed to fetch timeslots');
    }
    
    return data.data;
  } catch (error) {
    console.error('Error fetching timeslots:', error);
    throw error;
  }
}

