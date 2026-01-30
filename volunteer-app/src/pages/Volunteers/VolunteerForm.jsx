import React, { useState } from 'react';
import { Button } from '../../components';
import './VolunteerForm.css';

const VolunteerForm = ({ volunteer, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: volunteer?.name || '',
    contactInfo: volunteer?.contactInfo || '',
    availabilityStatus: volunteer?.availabilityStatus || 'available'
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.contactInfo.trim()) newErrors.contactInfo = 'Contact info is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form className="volunteer-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Full Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., John Doe"
          className={errors.name ? 'error' : ''}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="contactInfo">Contact Info *</label>
        <input
          type="text"
          id="contactInfo"
          name="contactInfo"
          value={formData.contactInfo}
          onChange={handleChange}
          placeholder="Email or phone number"
          className={errors.contactInfo ? 'error' : ''}
        />
        {errors.contactInfo && <span className="error-message">{errors.contactInfo}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="availabilityStatus">Availability Status</label>
        <select
          id="availabilityStatus"
          name="availabilityStatus"
          value={formData.availabilityStatus}
          onChange={handleChange}
        >
          <option value="available">Available</option>
          <option value="busy">Busy</option>
          <option value="unavailable">Unavailable</option>
        </select>
      </div>

      <div className="form-actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {volunteer ? 'Update Volunteer' : 'Add Volunteer'}
        </Button>
      </div>
    </form>
  );
};

export default VolunteerForm;
