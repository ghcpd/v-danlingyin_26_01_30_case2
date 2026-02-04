import React from 'react';
import './StatusBadge.css';

const StatusBadge = ({ status, type = 'assignment' }) => {
  const getStatusConfig = () => {
    if (type === 'assignment') {
      switch (status) {
        case 'confirmed':
          return { label: 'Confirmed', className: 'status-confirmed' };
        case 'pending':
          return { label: 'Pending', className: 'status-pending' };
        default:
          return { label: status, className: 'status-default' };
      }
    } else if (type === 'coverage') {
      switch (status) {
        case 'fully_staffed':
          return { label: 'Fully Staffed', className: 'status-fully-staffed' };
        case 'understaffed':
          return { label: 'Understaffed', className: 'status-understaffed' };
        case 'overstaffed':
          return { label: 'Overstaffed', className: 'status-overstaffed' };
        default:
          return { label: status, className: 'status-default' };
      }
    } else if (type === 'availability') {
      switch (status) {
        case 'available':
          return { label: 'Available', className: 'status-available' };
        case 'unavailable':
          return { label: 'Unavailable', className: 'status-unavailable' };
        case 'busy':
          return { label: 'Busy', className: 'status-busy' };
        default:
          return { label: status, className: 'status-default' };
      }
    }
    return { label: status, className: 'status-default' };
  };

  const config = getStatusConfig();

  return (
    <span className={`status-badge ${config.className}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;
