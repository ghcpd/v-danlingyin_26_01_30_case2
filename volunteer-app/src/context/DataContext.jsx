import React, { createContext, useContext, useState, useCallback } from 'react';
import { 
  initialEvents, 
  initialVolunteers, 
  initialTasks, 
  initialAssignments 
} from '../data/mockData';

const DataContext = createContext(null);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [events, setEvents] = useState(initialEvents);
  const [volunteers, setVolunteers] = useState(initialVolunteers);
  const [tasks, setTasks] = useState(initialTasks);
  const [assignments, setAssignments] = useState(initialAssignments);

  // Generate unique IDs
  const generateId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Event CRUD operations
  const addEvent = useCallback((event) => {
    const newEvent = { ...event, id: generateId('event') };
    setEvents(prev => [...prev, newEvent]);
    return newEvent;
  }, []);

  const updateEvent = useCallback((id, updates) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  }, []);

  const deleteEvent = useCallback((id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    // Also delete associated tasks and assignments
    const eventTasks = tasks.filter(t => t.eventId === id);
    const taskIds = eventTasks.map(t => t.id);
    setTasks(prev => prev.filter(t => t.eventId !== id));
    setAssignments(prev => prev.filter(a => !taskIds.includes(a.taskId)));
  }, [tasks]);

  const getEventById = useCallback((id) => {
    return events.find(e => e.id === id);
  }, [events]);

  // Volunteer CRUD operations
  const addVolunteer = useCallback((volunteer) => {
    const newVolunteer = { ...volunteer, id: generateId('vol') };
    setVolunteers(prev => [...prev, newVolunteer]);
    return newVolunteer;
  }, []);

  const updateVolunteer = useCallback((id, updates) => {
    setVolunteers(prev => prev.map(v => v.id === id ? { ...v, ...updates } : v));
  }, []);

  const deleteVolunteer = useCallback((id) => {
    setVolunteers(prev => prev.filter(v => v.id !== id));
    // Also delete associated assignments
    setAssignments(prev => prev.filter(a => a.volunteerId !== id));
  }, []);

  const getVolunteerById = useCallback((id) => {
    return volunteers.find(v => v.id === id);
  }, [volunteers]);

  // Task CRUD operations
  const addTask = useCallback((task) => {
    const newTask = { ...task, id: generateId('task') };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    // Also delete associated assignments
    setAssignments(prev => prev.filter(a => a.taskId !== id));
  }, []);

  const getTaskById = useCallback((id) => {
    return tasks.find(t => t.id === id);
  }, [tasks]);

  const getTasksByEventId = useCallback((eventId) => {
    return tasks.filter(t => t.eventId === eventId);
  }, [tasks]);

  // Assignment operations
  const addAssignment = useCallback((volunteerId, taskId, status = 'pending') => {
    // Check if assignment already exists
    const exists = assignments.some(
      a => a.volunteerId === volunteerId && a.taskId === taskId
    );
    if (exists) return null;
    
    const newAssignment = { volunteerId, taskId, status };
    setAssignments(prev => [...prev, newAssignment]);
    return newAssignment;
  }, [assignments]);

  const updateAssignmentStatus = useCallback((volunteerId, taskId, status) => {
    setAssignments(prev => 
      prev.map(a => 
        a.volunteerId === volunteerId && a.taskId === taskId 
          ? { ...a, status } 
          : a
      )
    );
  }, []);

  const removeAssignment = useCallback((volunteerId, taskId) => {
    setAssignments(prev => 
      prev.filter(a => !(a.volunteerId === volunteerId && a.taskId === taskId))
    );
  }, []);

  const getAssignmentsByTaskId = useCallback((taskId) => {
    return assignments.filter(a => a.taskId === taskId);
  }, [assignments]);

  const getAssignmentsByVolunteerId = useCallback((volunteerId) => {
    return assignments.filter(a => a.volunteerId === volunteerId);
  }, [assignments]);

  // Calculate task coverage status
  const getTaskCoverageStatus = useCallback((taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return null;
    
    const taskAssignments = assignments.filter(a => a.taskId === taskId);
    const confirmedCount = taskAssignments.filter(a => a.status === 'confirmed').length;
    const totalAssigned = taskAssignments.length;
    
    return {
      required: task.requiredCount,
      confirmed: confirmedCount,
      pending: totalAssigned - confirmedCount,
      total: totalAssigned,
      status: totalAssigned >= task.requiredCount ? 'fully_staffed' : 'understaffed',
      percentage: Math.round((totalAssigned / task.requiredCount) * 100)
    };
  }, [tasks, assignments]);

  // Get volunteers for a specific task with their assignment status
  const getVolunteersForTask = useCallback((taskId) => {
    const taskAssignments = assignments.filter(a => a.taskId === taskId);
    return taskAssignments.map(a => ({
      volunteer: volunteers.find(v => v.id === a.volunteerId),
      status: a.status
    })).filter(item => item.volunteer);
  }, [assignments, volunteers]);

  // Get available volunteers (not already assigned to a task)
  const getAvailableVolunteersForTask = useCallback((taskId) => {
    const assignedVolunteerIds = assignments
      .filter(a => a.taskId === taskId)
      .map(a => a.volunteerId);
    
    return volunteers.filter(
      v => !assignedVolunteerIds.includes(v.id) && v.availabilityStatus === 'available'
    );
  }, [assignments, volunteers]);

  const value = {
    // Data
    events,
    volunteers,
    tasks,
    assignments,
    
    // Event operations
    addEvent,
    updateEvent,
    deleteEvent,
    getEventById,
    
    // Volunteer operations
    addVolunteer,
    updateVolunteer,
    deleteVolunteer,
    getVolunteerById,
    
    // Task operations
    addTask,
    updateTask,
    deleteTask,
    getTaskById,
    getTasksByEventId,
    
    // Assignment operations
    addAssignment,
    updateAssignmentStatus,
    removeAssignment,
    getAssignmentsByTaskId,
    getAssignmentsByVolunteerId,
    
    // Computed data
    getTaskCoverageStatus,
    getVolunteersForTask,
    getAvailableVolunteersForTask
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
