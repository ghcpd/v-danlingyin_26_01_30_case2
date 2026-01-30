import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Card, CardBody, Button, Modal } from '../../components';
import EventForm from './EventForm';
import './EventList.css';

const EventList = () => {
  const navigate = useNavigate();
  const { events, tasks, getTaskCoverageStatus, addEvent, deleteEvent } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getEventStats = (eventId) => {
    const eventTasks = tasks.filter(t => t.eventId === eventId);
    let totalRequired = 0;
    let totalAssigned = 0;
    let fullyStaffed = 0;

    eventTasks.forEach(task => {
      const coverage = getTaskCoverageStatus(task.id);
      if (coverage) {
        totalRequired += coverage.required;
        totalAssigned += coverage.total;
        if (coverage.status === 'fully_staffed') {
          fullyStaffed++;
        }
      }
    });

    return {
      taskCount: eventTasks.length,
      totalRequired,
      totalAssigned,
      fullyStaffed,
      percentage: eventTasks.length > 0 
        ? Math.round((fullyStaffed / eventTasks.length) * 100) 
        : 0
    };
  };

  const handleCreateEvent = (eventData) => {
    addEvent(eventData);
    setIsModalOpen(false);
  };

  const handleDeleteEvent = (e, eventId) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this event? All associated tasks and assignments will also be deleted.')) {
      deleteEvent(eventId);
    }
  };

  return (
    <div className="event-list-page">
      <div className="page-header">
        <div className="page-header-content">
          <h1>Events</h1>
          <p className="page-subtitle">Manage your events and volunteer assignments</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          + Create Event
        </Button>
      </div>

      <div className="events-grid">
        {events.map(event => {
          const stats = getEventStats(event.id);
          return (
            <Card 
              key={event.id} 
              hoverable 
              onClick={() => navigate(`/events/${event.id}`)}
              className="event-card"
            >
              <CardBody>
                <div className="event-card-header">
                  <span className="event-date-badge">{formatDate(event.date)}</span>
                  <button 
                    className="delete-btn"
                    onClick={(e) => handleDeleteEvent(e, event.id)}
                    title="Delete event"
                  >
                    🗑️
                  </button>
                </div>
                <h3 className="event-title">{event.name}</h3>
                <p className="event-location">📍 {event.location}</p>
                <p className="event-description">{event.description}</p>
                
                <div className="event-stats">
                  <div className="stat-item">
                    <span className="stat-value">{stats.taskCount}</span>
                    <span className="stat-label">Tasks</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{stats.totalAssigned}</span>
                    <span className="stat-label">Assigned</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{stats.fullyStaffed}/{stats.taskCount}</span>
                    <span className="stat-label">Staffed</span>
                  </div>
                </div>

                <div className="event-progress">
                  <div className="progress-bar-container">
                    <div 
                      className={`progress-fill ${stats.percentage === 100 ? 'complete' : ''}`}
                      style={{ width: `${stats.percentage}%` }}
                    />
                  </div>
                  <span className="progress-text">{stats.percentage}% staffed</span>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      {events.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📅</div>
          <h3>No events yet</h3>
          <p>Create your first event to start coordinating volunteers</p>
          <Button onClick={() => setIsModalOpen(true)}>Create Event</Button>
        </div>
      )}

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Create New Event"
      >
        <EventForm 
          onSubmit={handleCreateEvent}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default EventList;
