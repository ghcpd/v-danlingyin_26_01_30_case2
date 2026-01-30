import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Card, CardBody, Button, StatusBadge, Modal, ProgressBar } from '../../components';
import TaskForm from './TaskForm';
import TaskAssignment from './TaskAssignment';
import './EventDetail.css';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    getEventById, 
    getTasksByEventId, 
    getTaskCoverageStatus,
    getVolunteersForTask,
    addTask,
    deleteTask,
    updateEvent
  } = useData();

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);

  const event = getEventById(id);
  const tasks = getTasksByEventId(id);

  if (!event) {
    return (
      <div className="event-detail-page">
        <div className="not-found">
          <h2>Event not found</h2>
          <Button onClick={() => navigate('/')}>Back to Events</Button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleAddTask = (taskData) => {
    addTask({ ...taskData, eventId: id });
    setIsTaskModalOpen(false);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Delete this task and all its assignments?')) {
      deleteTask(taskId);
    }
  };

  const handleOpenAssignment = (taskId) => {
    setSelectedTaskId(taskId);
    setIsAssignmentModalOpen(true);
  };

  // Calculate overall event stats
  const getOverallStats = () => {
    let totalRequired = 0;
    let totalAssigned = 0;
    let totalConfirmed = 0;

    tasks.forEach(task => {
      const coverage = getTaskCoverageStatus(task.id);
      if (coverage) {
        totalRequired += coverage.required;
        totalAssigned += coverage.total;
        totalConfirmed += coverage.confirmed;
      }
    });

    return { totalRequired, totalAssigned, totalConfirmed };
  };

  const stats = getOverallStats();

  return (
    <div className="event-detail-page">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Events
      </button>

      <div className="event-header">
        <div className="event-header-info">
          <span className="event-date">{formatDate(event.date)}</span>
          <h1>{event.name}</h1>
          <p className="event-location">📍 {event.location}</p>
          <p className="event-description">{event.description}</p>
        </div>
        
        <div className="event-summary-card">
          <h3>Staffing Overview</h3>
          <div className="summary-stats">
            <div className="summary-stat">
              <span className="summary-value">{tasks.length}</span>
              <span className="summary-label">Tasks</span>
            </div>
            <div className="summary-stat">
              <span className="summary-value">{stats.totalAssigned}</span>
              <span className="summary-label">Assigned</span>
            </div>
            <div className="summary-stat">
              <span className="summary-value">{stats.totalRequired}</span>
              <span className="summary-label">Required</span>
            </div>
            <div className="summary-stat">
              <span className="summary-value">{stats.totalConfirmed}</span>
              <span className="summary-label">Confirmed</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tasks-section">
        <div className="section-header">
          <h2>Tasks</h2>
          <Button onClick={() => setIsTaskModalOpen(true)}>+ Add Task</Button>
        </div>

        <div className="tasks-grid">
          {tasks.map(task => {
            const coverage = getTaskCoverageStatus(task.id);
            const volunteers = getVolunteersForTask(task.id);

            return (
              <Card key={task.id} className="task-card">
                <CardBody>
                  <div className="task-header">
                    <h3>{task.title}</h3>
                    <StatusBadge status={coverage?.status} type="coverage" />
                  </div>

                  <div className="task-progress">
                    <ProgressBar 
                      current={coverage?.total || 0} 
                      total={coverage?.required || 0} 
                    />
                  </div>

                  <div className="task-meta">
                    <span className="meta-item">
                      👥 {coverage?.confirmed || 0} confirmed, {coverage?.pending || 0} pending
                    </span>
                  </div>

                  <div className="assigned-volunteers">
                    {volunteers.length > 0 ? (
                      <ul className="volunteer-list">
                        {volunteers.slice(0, 3).map(({ volunteer, status }) => (
                          <li key={volunteer.id} className="volunteer-item">
                            <span className="volunteer-name">{volunteer.name}</span>
                            <StatusBadge status={status} type="assignment" />
                          </li>
                        ))}
                        {volunteers.length > 3 && (
                          <li className="more-volunteers">
                            +{volunteers.length - 3} more
                          </li>
                        )}
                      </ul>
                    ) : (
                      <p className="no-volunteers">No volunteers assigned</p>
                    )}
                  </div>

                  <div className="task-actions">
                    <Button 
                      variant="outline" 
                      size="small"
                      onClick={() => handleOpenAssignment(task.id)}
                    >
                      Manage Assignments
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="small"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      🗑️
                    </Button>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>

        {tasks.length === 0 && (
          <div className="empty-tasks">
            <p>No tasks created for this event yet.</p>
            <Button onClick={() => setIsTaskModalOpen(true)}>Create First Task</Button>
          </div>
        )}
      </div>

      <Modal 
        isOpen={isTaskModalOpen} 
        onClose={() => setIsTaskModalOpen(false)}
        title="Add New Task"
      >
        <TaskForm 
          onSubmit={handleAddTask}
          onCancel={() => setIsTaskModalOpen(false)}
        />
      </Modal>

      <Modal 
        isOpen={isAssignmentModalOpen} 
        onClose={() => setIsAssignmentModalOpen(false)}
        title="Manage Assignments"
      >
        {selectedTaskId && (
          <TaskAssignment 
            taskId={selectedTaskId}
            onClose={() => setIsAssignmentModalOpen(false)}
          />
        )}
      </Modal>
    </div>
  );
};

export default EventDetail;
