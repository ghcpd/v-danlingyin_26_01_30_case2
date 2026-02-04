// Data Models for Event Volunteer Coordination App

/**
 * Event Model
 * Represents an event that needs volunteers
 */
export const EventModel = {
  id: '',           // Unique identifier
  name: '',         // Event name
  date: '',         // Event date (ISO string)
  location: '',     // Event location
  description: ''   // Event description
};

/**
 * Volunteer Model
 * Represents a volunteer who can be assigned to tasks
 */
export const VolunteerModel = {
  id: '',                    // Unique identifier
  name: '',                  // Volunteer's full name
  contactInfo: '',           // Email or phone
  availabilityStatus: ''     // 'available' | 'unavailable' | 'busy'
};

/**
 * Task Model
 * Represents a task within an event that needs volunteers
 */
export const TaskModel = {
  id: '',              // Unique identifier
  eventId: '',         // Reference to parent event
  title: '',           // Task title (e.g., "Registration", "Logistics")
  requiredCount: 0     // Number of volunteers needed
};

/**
 * Assignment Model
 * Represents the assignment of a volunteer to a task
 */
export const AssignmentModel = {
  volunteerId: '',     // Reference to volunteer
  taskId: '',          // Reference to task
  status: ''           // 'pending' | 'confirmed'
};

// Assignment Status Types
export const AssignmentStatus = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed'
};

// Volunteer Availability Types
export const AvailabilityStatus = {
  AVAILABLE: 'available',
  UNAVAILABLE: 'unavailable',
  BUSY: 'busy'
};

// Task Coverage Status (calculated)
export const CoverageStatus = {
  UNDERSTAFFED: 'understaffed',
  FULLY_STAFFED: 'fully_staffed',
  OVERSTAFFED: 'overstaffed'
};
