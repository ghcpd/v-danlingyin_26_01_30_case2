import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Button, StatusBadge } from '../../components';
import './TaskAssignment.css';

const TaskAssignment = ({ taskId, onClose }) => {
  const { 
    getTaskById,
    getVolunteersForTask,
    getAvailableVolunteersForTask,
    addAssignment,
    removeAssignment,
    updateAssignmentStatus,
    getTaskCoverageStatus
  } = useData();

  const [searchTerm, setSearchTerm] = useState('');

  const task = getTaskById(taskId);
  const assignedVolunteers = getVolunteersForTask(taskId);
  const availableVolunteers = getAvailableVolunteersForTask(taskId);
  const coverage = getTaskCoverageStatus(taskId);

  const filteredAvailable = availableVolunteers.filter(v => 
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.contactInfo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAssign = (volunteerId) => {
    addAssignment(volunteerId, taskId, 'pending');
  };

  const handleUnassign = (volunteerId) => {
    removeAssignment(volunteerId, taskId);
  };

  const handleToggleStatus = (volunteerId, currentStatus) => {
    const newStatus = currentStatus === 'confirmed' ? 'pending' : 'confirmed';
    updateAssignmentStatus(volunteerId, taskId, newStatus);
  };

  if (!task) return null;

  return (
    <div className="task-assignment">
      <div className="assignment-header">
        <h3>{task.title}</h3>
        <div className="coverage-info">
          <StatusBadge status={coverage?.status} type="coverage" />
          <span className="coverage-text">
            {coverage?.total || 0} / {coverage?.required || 0} volunteers
          </span>
        </div>
      </div>

      <div className="assignment-sections">
        <div className="assigned-section">
          <h4>Assigned Volunteers ({assignedVolunteers.length})</h4>
          {assignedVolunteers.length > 0 ? (
            <ul className="assignment-list">
              {assignedVolunteers.map(({ volunteer, status }) => (
                <li key={volunteer.id} className="assignment-item">
                  <div className="volunteer-info">
                    <span className="volunteer-name">{volunteer.name}</span>
                    <span className="volunteer-contact">{volunteer.contactInfo}</span>
                  </div>
                  <div className="assignment-actions">
                    <button
                      className={`status-toggle ${status}`}
                      onClick={() => handleToggleStatus(volunteer.id, status)}
                      title={status === 'confirmed' ? 'Mark as pending' : 'Mark as confirmed'}
                    >
                      {status === 'confirmed' ? '✓ Confirmed' : '⏳ Pending'}
                    </button>
                    <button
                      className="unassign-btn"
                      onClick={() => handleUnassign(volunteer.id)}
                      title="Remove assignment"
                    >
                      ✕
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="no-assignments">No volunteers assigned yet</p>
          )}
        </div>

        <div className="available-section">
          <h4>Available Volunteers ({filteredAvailable.length})</h4>
          <input
            type="text"
            className="search-input"
            placeholder="Search volunteers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {filteredAvailable.length > 0 ? (
            <ul className="available-list">
              {filteredAvailable.map(volunteer => (
                <li key={volunteer.id} className="available-item">
                  <div className="volunteer-info">
                    <span className="volunteer-name">{volunteer.name}</span>
                    <span className="volunteer-contact">{volunteer.contactInfo}</span>
                  </div>
                  <Button
                    size="small"
                    variant="outline"
                    onClick={() => handleAssign(volunteer.id)}
                  >
                    + Assign
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="no-available">
              {searchTerm 
                ? 'No matching volunteers found' 
                : 'No available volunteers'}
            </p>
          )}
        </div>
      </div>

      <div className="assignment-footer">
        <Button variant="secondary" onClick={onClose}>Done</Button>
      </div>
    </div>
  );
};

export default TaskAssignment;
