// Environment configuration helper
const createEnv = () => ({
  // App Configuration
  appName: import.meta.env.VITE_APP_NAME || 'Pickleball Court Booking',
  appDescription: import.meta.env.VITE_APP_DESCRIPTION || 'Book your pickleball court easily',
  
  // API Configuration
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  apiTimeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000', 10),
  useMockData: import.meta.env.VITE_USE_MOCK_DATA === 'true', // Toggle between mock and real API
  
  // Feature Flags
  features: {
    booking: import.meta.env.VITE_ENABLE_BOOKING === 'true',
    payments: import.meta.env.VITE_ENABLE_PAYMENTS === 'true',
    notifications: import.meta.env.VITE_ENABLE_NOTIFICATIONS === 'true',
  },
  
  // Environment
  environment: import.meta.env.VITE_ENVIRONMENT || 'development',
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  
  // Booking Configuration
  booking: {
    defaultDuration: parseInt(import.meta.env.VITE_DEFAULT_BOOKING_DURATION || '60', 10),
    minDuration: parseInt(import.meta.env.VITE_MIN_BOOKING_DURATION || '30', 10),
    maxDuration: parseInt(import.meta.env.VITE_MAX_BOOKING_DURATION || '120', 10),
    slotsPerDay: parseInt(import.meta.env.VITE_BOOKING_SLOTS_PER_DAY || '24', 10),
  },
  
  // Court Configuration
  court: {
    defaultPrice: parseInt(import.meta.env.VITE_DEFAULT_COURT_PRICE || '100000', 10),
    currency: import.meta.env.VITE_CURRENCY || 'VND',
  },
} as const);

// Export environment singleton
export const env = createEnv();

// Type guard for environment validation
export const validateEnv = () => {
  const required = [
    'VITE_API_BASE_URL',
  ];
  
  const missing = required.filter(key => !import.meta.env[key]);
  
  if (missing.length > 0 && env.isDevelopment) {
    console.warn(`Missing environment variables: ${missing.join(', ')}`);
  }
};