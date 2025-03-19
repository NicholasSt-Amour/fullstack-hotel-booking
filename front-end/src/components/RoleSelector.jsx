import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/RoleSelector.css';  // Correct relative path

const RoleSelector = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const navigate = useNavigate();  // Hook to handle redirection

  // Handle the role selection
  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  // Handle confirm button click (navigate to the next page based on the role)
  const handleConfirmSelection = () => {
  if (selectedRole) {
    // Dynamically navigate based on the selected role
    const route = selectedRole.toLowerCase(); // e.g., "employee" or "client"
    navigate(`/${route}`, { state: { role: selectedRole } }); // Pass the selected role to the next page
  }
};

  return (
    <div className="role-selector-container">
      <div className="role-selector-card">
        <h1 className="title">Select Your Role</h1>
        <div className="button-group">
          {['Employee', 'Client'].map((role) => (
            <button
              key={role}
              onClick={() => handleRoleSelect(role)}
              className={`role-button ${selectedRole === role ? 'selected' : ''}`}
            >
              {role}
            </button>
          ))}
        </div>
        {selectedRole && (
          <p className="selection-text">
            You selected: <span className="selected-role">{selectedRole}</span>
          </p>
        )}
        <button
          onClick={handleConfirmSelection}
          disabled={!selectedRole}
          className={`confirm-button ${!selectedRole ? 'disabled' : ''}`}
        >
          Confirm Selection
        </button>
      </div>
    </div>
  );
};

export default RoleSelector;
