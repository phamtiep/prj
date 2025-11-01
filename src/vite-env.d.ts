/// <reference types="vite/client" />

interface ImportMetaEnv {
  // App Configuration
  readonly VITE_APP_NAME: string
  readonly VITE_APP_DESCRIPTION: string
  
  // API Configuration
  readonly VITE_API_BASE_URL: string
  readonly VITE_API_TIMEOUT: string
  
  // Feature Flags
  readonly VITE_ENABLE_BOOKING: string
  readonly VITE_ENABLE_PAYMENTS: string
  readonly VITE_ENABLE_NOTIFICATIONS: string
  
  // Environment
  readonly VITE_ENVIRONMENT: string
  
  // Booking Configuration
  readonly VITE_DEFAULT_BOOKING_DURATION: string
  readonly VITE_MIN_BOOKING_DURATION: string
  readonly VITE_MAX_BOOKING_DURATION: string
  readonly VITE_BOOKING_SLOTS_PER_DAY: string
  
  // Court Configuration
  readonly VITE_DEFAULT_COURT_PRICE: string
  readonly VITE_CURRENCY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
