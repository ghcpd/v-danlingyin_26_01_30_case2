// Mock data for the Event Volunteer Coordination App

export const initialEvents = [
  {
    id: 'event-1',
    name: 'Tech Conference 2026',
    date: '2026-03-15',
    location: 'Convention Center, Downtown',
    description: 'Annual technology conference featuring speakers from top tech companies. Expected attendance: 500+ people.'
  },
  {
    id: 'event-2',
    name: 'Community Cleanup Day',
    date: '2026-04-22',
    location: 'Central Park',
    description: 'Earth Day community cleanup event. Volunteers will help clean trails, plant trees, and sort recyclables.'
  },
  {
    id: 'event-3',
    name: 'Charity Marathon',
    date: '2026-05-10',
    location: 'Riverside Drive',
    description: '10K marathon fundraiser for local children\'s hospital. Need volunteers for water stations, registration, and first aid.'
  }
];

export const initialVolunteers = [
  {
    id: 'vol-1',
    name: 'Alice Johnson',
    contactInfo: 'alice.j@email.com',
    availabilityStatus: 'available'
  },
  {
    id: 'vol-2',
    name: 'Bob Smith',
    contactInfo: 'bob.smith@email.com',
    availabilityStatus: 'available'
  },
  {
    id: 'vol-3',
    name: 'Carol Williams',
    contactInfo: 'carol.w@email.com',
    availabilityStatus: 'busy'
  },
  {
    id: 'vol-4',
    name: 'David Brown',
    contactInfo: 'david.b@email.com',
    availabilityStatus: 'available'
  },
  {
    id: 'vol-5',
    name: 'Emma Davis',
    contactInfo: 'emma.d@email.com',
    availabilityStatus: 'available'
  },
  {
    id: 'vol-6',
    name: 'Frank Miller',
    contactInfo: 'frank.m@email.com',
    availabilityStatus: 'unavailable'
  },
  {
    id: 'vol-7',
    name: 'Grace Lee',
    contactInfo: 'grace.l@email.com',
    availabilityStatus: 'available'
  },
  {
    id: 'vol-8',
    name: 'Henry Wilson',
    contactInfo: 'henry.w@email.com',
    availabilityStatus: 'available'
  }
];

export const initialTasks = [
  // Tech Conference Tasks
  {
    id: 'task-1',
    eventId: 'event-1',
    title: 'Registration Desk',
    requiredCount: 3
  },
  {
    id: 'task-2',
    eventId: 'event-1',
    title: 'Speaker Support',
    requiredCount: 2
  },
  {
    id: 'task-3',
    eventId: 'event-1',
    title: 'AV Technical Support',
    requiredCount: 2
  },
  {
    id: 'task-4',
    eventId: 'event-1',
    title: 'Catering Coordination',
    requiredCount: 4
  },
  // Community Cleanup Tasks
  {
    id: 'task-5',
    eventId: 'event-2',
    title: 'Trail Cleanup Team',
    requiredCount: 5
  },
  {
    id: 'task-6',
    eventId: 'event-2',
    title: 'Tree Planting',
    requiredCount: 3
  },
  {
    id: 'task-7',
    eventId: 'event-2',
    title: 'Recycling Station',
    requiredCount: 2
  },
  // Charity Marathon Tasks
  {
    id: 'task-8',
    eventId: 'event-3',
    title: 'Registration',
    requiredCount: 4
  },
  {
    id: 'task-9',
    eventId: 'event-3',
    title: 'Water Stations',
    requiredCount: 6
  },
  {
    id: 'task-10',
    eventId: 'event-3',
    title: 'First Aid Support',
    requiredCount: 2
  },
  {
    id: 'task-11',
    eventId: 'event-3',
    title: 'Finish Line Coordination',
    requiredCount: 3
  }
];

export const initialAssignments = [
  // Tech Conference Assignments
  { volunteerId: 'vol-1', taskId: 'task-1', status: 'confirmed' },
  { volunteerId: 'vol-2', taskId: 'task-1', status: 'confirmed' },
  { volunteerId: 'vol-3', taskId: 'task-2', status: 'pending' },
  { volunteerId: 'vol-4', taskId: 'task-3', status: 'confirmed' },
  { volunteerId: 'vol-5', taskId: 'task-4', status: 'confirmed' },
  { volunteerId: 'vol-7', taskId: 'task-4', status: 'pending' },
  
  // Community Cleanup Assignments
  { volunteerId: 'vol-1', taskId: 'task-5', status: 'confirmed' },
  { volunteerId: 'vol-2', taskId: 'task-5', status: 'confirmed' },
  { volunteerId: 'vol-4', taskId: 'task-5', status: 'pending' },
  { volunteerId: 'vol-5', taskId: 'task-6', status: 'confirmed' },
  { volunteerId: 'vol-7', taskId: 'task-6', status: 'confirmed' },
  { volunteerId: 'vol-8', taskId: 'task-6', status: 'confirmed' },
  { volunteerId: 'vol-8', taskId: 'task-7', status: 'pending' },
  
  // Charity Marathon Assignments
  { volunteerId: 'vol-1', taskId: 'task-8', status: 'confirmed' },
  { volunteerId: 'vol-2', taskId: 'task-9', status: 'pending' },
  { volunteerId: 'vol-4', taskId: 'task-9', status: 'confirmed' },
  { volunteerId: 'vol-5', taskId: 'task-10', status: 'confirmed' },
  { volunteerId: 'vol-7', taskId: 'task-11', status: 'pending' }
];
