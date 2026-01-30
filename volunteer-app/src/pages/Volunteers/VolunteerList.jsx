import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Card, CardBody, Button, StatusBadge, Modal } from '../../components';
import VolunteerForm from './VolunteerForm';
import './VolunteerList.css';

const VolunteerList = () => {
  const { 
    volunteers, 
    events,
    tasks,
    getAssignmentsByVolunteerId,
    getTaskById,
    addVolunteer,
    updateVolunteer,
    deleteVolunteer
  } = useData();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVolunteer, setEditingVolunteer] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getVolunteerAssignments = (volunteerId) => {
    const assignments = getAssignmentsByVolunteerId(volunteerId);
    return assignments.map(a => {
      const task = getTaskById(a.taskId);
      const event = task ? events.find(e => e.id === task.eventId) : null;
      return {
        ...a,
        task,
        event
      };
    }).filter(a => a.task && a.event);
  };

  const filteredVolunteers = volunteers.filter(v => {
    const matchesStatus = filterStatus === 'all' || v.availabilityStatus === filterStatus;
    const matchesSearch = 
      v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.contactInfo.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleCreateVolunteer = (data) => {
    addVolunteer(data);
    setIsModalOpen(false);
  };

  const handleUpdateVolunteer = (data) => {
    updateVolunteer(editingVolunteer.id, data);
    setEditingVolunteer(null);
    setIsModalOpen(false);
  };

  const handleEdit = (volunteer) => {
    setEditingVolunteer(volunteer);
    setIsModalOpen(true);
  };

  const handleDelete = (volunteerId) => {
    if (window.confirm('Delete this volunteer? All their assignments will also be removed.')) {
      deleteVolunteer(volunteerId);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingVolunteer(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'available';
      case 'unavailable': return 'unavailable';
      case 'busy': return 'busy';
      default: return 'default';
    }
  };

  return (
    <div className="volunteer-list-page">
      <div className="page-header">
        <div className="page-header-content">
          <h1>Volunteers</h1>
          <p className="page-subtitle">Manage your volunteer database</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          + Add Volunteer
        </Button>
      </div>

      <div className="filters-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search volunteers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            All ({volunteers.length})
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'available' ? 'active' : ''}`}
            onClick={() => setFilterStatus('available')}
          >
            Available ({volunteers.filter(v => v.availabilityStatus === 'available').length})
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'busy' ? 'active' : ''}`}
            onClick={() => setFilterStatus('busy')}
          >
            Busy ({volunteers.filter(v => v.availabilityStatus === 'busy').length})
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'unavailable' ? 'active' : ''}`}
            onClick={() => setFilterStatus('unavailable')}
          >
            Unavailable ({volunteers.filter(v => v.availabilityStatus === 'unavailable').length})
          </button>
        </div>
      </div>

      <div className="volunteers-grid">
        {filteredVolunteers.map(volunteer => {
          const assignments = getVolunteerAssignments(volunteer.id);
          const confirmedCount = assignments.filter(a => a.status === 'confirmed').length;
          
          return (
            <Card key={volunteer.id} className="volunteer-card">
              <CardBody>
                <div className="volunteer-header">
                  <div className="volunteer-avatar">
                    {volunteer.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="volunteer-info">
                    <h3>{volunteer.name}</h3>
                    <p className="contact">{volunteer.contactInfo}</p>
                  </div>
                  <StatusBadge 
                    status={volunteer.availabilityStatus} 
                    type="availability" 
                  />
                </div>

                <div className="volunteer-stats">
                  <div className="stat">
                    <span className="stat-value">{assignments.length}</span>
                    <span className="stat-label">Assignments</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{confirmedCount}</span>
                    <span className="stat-label">Confirmed</span>
                  </div>
                </div>

                {assignments.length > 0 && (
                  <div className="assignments-preview">
                    <h4>Current Assignments</h4>
                    <ul>
                      {assignments.slice(0, 3).map((a, idx) => (
                        <li key={idx}>
                          <span className="task-name">{a.task.title}</span>
                          <span className="event-name">{a.event.name}</span>
                          <StatusBadge status={a.status} type="assignment" />
                        </li>
                      ))}
                      {assignments.length > 3 && (
                        <li className="more">+{assignments.length - 3} more</li>
                      )}
                    </ul>
                  </div>
                )}

                <div className="volunteer-actions">
                  <Button 
                    variant="outline" 
                    size="small"
                    onClick={() => handleEdit(volunteer)}
                  >
                    Edit
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="small"
                    onClick={() => handleDelete(volunteer.id)}
                  >
                    🗑️
                  </Button>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      {filteredVolunteers.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No volunteers found</h3>
          <p>
            {searchTerm || filterStatus !== 'all' 
              ? 'Try adjusting your filters'
              : 'Add your first volunteer to get started'}
          </p>
          {!searchTerm && filterStatus === 'all' && (
            <Button onClick={() => setIsModalOpen(true)}>Add Volunteer</Button>
          )}
        </div>
      )}

      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
        title={editingVolunteer ? 'Edit Volunteer' : 'Add New Volunteer'}
      >
        <VolunteerForm 
          volunteer={editingVolunteer}
          onSubmit={editingVolunteer ? handleUpdateVolunteer : handleCreateVolunteer}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default VolunteerList;
