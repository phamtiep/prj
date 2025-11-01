// Export all services
// Main service exports - Use this for all data operations
// It will automatically switch between mock data and real API based on env config

export * from './dataService';

// Also export API services directly if needed for advanced use cases
export * as courtAPI from './courtService';
export * as bookingAPI from './bookingService';
export * as timeslotAPI from './timeslotService';
