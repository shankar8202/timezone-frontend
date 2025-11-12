// Server Component - Fetches data on the server using SSR/ISR
import { Suspense } from 'react';
import { getInitialData } from '../lib/api-server';
import TimezoneConverter from '../components/TimezoneConverter';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorDisplay from '../components/ErrorDisplay';

// This is a Server Component that fetches data on the server
// Using ISR (Incremental Static Regeneration) with revalidate
export const revalidate = 120; // Revalidate 

async function TimezoneConverterWrapper() {
  try {
    // data fetching
    const { timezones, timeslots } = await getInitialData();

    // Pass data as props to client component
    return (
      <TimezoneConverter 
        initialTimezones={timezones} 
        initialTimeslots={timeslots} 
      />
    );
  } catch (error) {
    const errorMessage = error instanceof Error 
      ? error.message 
      : 'Failed to load data';
    
    return <ErrorDisplay error={errorMessage} />;
  }
}

// Main page component with Suspense for better UX
export default function Home() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <TimezoneConverterWrapper />
    </Suspense>
  );
}


