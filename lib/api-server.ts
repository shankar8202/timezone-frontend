// Server-side API functions for SSR/SSG/ISR
// These run on the server and can be used in Server Components

const API_BASE_URL = process.env.API_URL  || 'http://localhost:5000/api';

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

// Fetch all timezones (Server-side)
export async function getTimezones(): Promise<Timezone[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/timezones`, {
      
      next: { 
        revalidate: 3600 // Revalidate every hour (ISR)
      },
      // Adding cache headers for  performance
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch timezones: ${response.statusText}`);
    }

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

// Fetch all timeslots (Server-side)
export async function getTimeslots(): Promise<Timeslot[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/timeslots`, {
     
      next: { 
        revalidate: 300 // ISR: Revalidate every 5 minutes
      },
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch timeslots: ${response.statusText}`);
    }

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

// Fetch both timezones and timeslots in parallel (optimized for Server Components)
export async function getInitialData() {
  try {
    
    const [timezones, timeslots] = await Promise.all([
      getTimezones(),
      getTimeslots(),
    ]);

    return {
      timezones,
      timeslots,
    };
  } catch (error) {
    console.error('Error fetching initial data:', error);
    throw error;
  }
}

