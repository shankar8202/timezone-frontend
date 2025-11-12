'use client';

import { useState } from 'react';
import type { Timezone, Timeslot } from '../lib/api-server';
import { convertTimeslots, formatDateTime, formatConvertedDateTime, formatDateTimeWithTimezone, formatConvertedDateTimeWithTimezone } from '../lib/timezone-utils';

interface ConvertedTimeslot {
  original: Date;
  converted: Date;
  timeslot: Timeslot;
}

interface TimezoneConverterProps {
  initialTimezones: Timezone[];
  initialTimeslots: Timeslot[];
}

export default function TimezoneConverter({ 
  initialTimezones, 
  initialTimeslots 
}: TimezoneConverterProps) {
  const [selectedTimezone, setSelectedTimezone] = useState<Timezone | null>(null);
  const [selectedTimeslot, setSelectedTimeslot] = useState<ConvertedTimeslot | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // Convert timeslots when user selects a timezone
  const convertedTimeslots = convertTimeslots(initialTimeslots, selectedTimezone);

  // Handle timezone selection
  const handleTimezoneChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const timezoneId = e.target.value;
    const timezone = initialTimezones.find((tz) => tz.id === timezoneId) || null;
    setSelectedTimezone(timezone);
    setSelectedTimeslot(null);
    setShowDetails(false);
  };

  // Handle timeslot selection
  const handleTimeslotSelect = (convertedTimeslot: ConvertedTimeslot) => {
    setSelectedTimeslot(convertedTimeslot);
    setShowDetails(false);
  };

  
  const handleShowDetails = () => {
    setShowDetails(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-blue-50 to-purple-50 dark:from-zinc-900 dark:via-blue-900/20 dark:to-purple-900/20 py-8 px-4">
      <div className="max-w-5xl mx-auto">
   
        <div className="text-center mb-10 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            Timezone Timeslot Converter
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base">
            Convert UTC timeslots to any timezone with ease
          </p>
        </div>

      
        <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <label 
            htmlFor="timezone-select" 
            className="block text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300 flex items-center gap-2"
          >
          
            Select Timezone
          </label>
          <div className="relative">
            <select
              id="timezone-select"
              value={selectedTimezone?.id || ''}
              onChange={handleTimezoneChange}
              className="w-full px-5 py-3.5 border-2 border-zinc-300 dark:border-zinc-700 rounded-xl bg-white dark:bg-zinc-800 text-black dark:text-zinc-50 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-300 shadow-sm hover:shadow-md appearance-none cursor-pointer font-medium"
            >
              <option value="">UTC (Default)</option>
              {initialTimezones.map((tz) => (
                <option key={tz.id} value={tz.id}>
                  {tz.name} (UTC{tz.offset >= 0 ? '+' : ''}{tz.offset})
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-5 h-5 text-zinc-500 dark:text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

       
        <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
             
              Timeslots {selectedTimezone ? `(${selectedTimezone.name})` : '(UTC)'}
            </h2>
            {selectedTimezone && (
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium animate-scale-in">
                UTC{selectedTimezone.offset >= 0 ? '+' : ''}{selectedTimezone.offset}
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {convertedTimeslots.map((convertedTs, index) => {
              const isSelected = selectedTimeslot?.timeslot._id === convertedTs.timeslot._id;
              return (
                <button
                  key={convertedTs.timeslot._id || index}
                  onClick={() => handleTimeslotSelect(convertedTs)}
                  style={{ 
                    animationDelay: `${index * 0.03}s`,
                    animation: 'fadeIn 0.5s ease-out forwards',
                    opacity: 0
                  }}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                    isSelected
                      ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/40 dark:to-blue-800/40 shadow-lg shadow-blue-500/20 scale-105'
                      : 'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md hover:shadow-blue-500/10'
                  }`}
                >
                  <div className="text-center">
                    <div className={`text-lg font-bold transition-colors duration-300 ${
                      isSelected 
                        ? 'text-blue-700 dark:text-blue-300' 
                        : 'text-zinc-800 dark:text-zinc-200'
                    }`}>
                      {selectedTimezone
                        ? formatConvertedDateTime(convertedTs.converted)
                        : formatDateTime(convertedTs.original)}
                    </div>
                    {selectedTimezone && (
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 font-medium">
                        UTC: {formatDateTime(convertedTs.original)}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        
        {selectedTimeslot && !showDetails && (
          <div className="mb-8 text-center animate-scale-in">
            <button
              onClick={handleShowDetails}
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>Show Timeslot Details</span>
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        )}

       
        {showDetails && selectedTimeslot && (
          <div className="mt-6 p-8 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 shadow-2xl animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
                <span>📋</span>
                Timeslot Details
              </h3>
              <button
                onClick={() => setShowDetails(false)}
                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors duration-200"
                aria-label="Close details"
              >
                <svg className="w-5 h-5 text-zinc-600 dark:text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="space-y-4">
              <div className="p-6 bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700 transform hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400 mb-2">
                  
                  Original Timeslot (UTC)
                </div>
                <div className="text-2xl font-bold text-zinc-800 dark:text-zinc-200">
                  {formatDateTimeWithTimezone(selectedTimeslot.original, 'UTC')}
                </div>
              </div>
              {selectedTimezone && (
                <div className="p-6 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-900/30 dark:via-purple-900/30 dark:to-pink-900/30 rounded-xl border-2 border-blue-200 dark:border-blue-800 transform hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-blue-500/10">
                  <div className="flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300 mb-2">
                   
                    Converted Timeslot ({selectedTimezone.name})
                  </div>
                  <div className="text-2xl font-bold text-blue-800 dark:text-blue-200 mb-3">
                    {formatConvertedDateTimeWithTimezone(selectedTimeslot.converted, selectedTimezone.name)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 font-medium">
                    <span className="px-3 py-1 bg-blue-200 dark:bg-blue-800 rounded-full">
                      Offset: UTC{selectedTimezone.offset >= 0 ? '+' : ''}{selectedTimezone.offset} hours
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

