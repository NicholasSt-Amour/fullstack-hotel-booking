import {  useState } from "react";import { useNavigate } from 'react-router-dom';
import '../style/RoleSelector.css';  // Correct relative path

const RoleSelector = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [nas, setNAS] = useState('');
  const navigate = useNavigate();  // Hook to handle redirection
  const [err, setError] = useState("");


  // Handle the role selection
  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  const verifyNAS = async() => {
    try {
      const response = await fetch(`http://localhost:8080/NAS/${nas}`)
      const data = await response.json();

      if (data.exists) {
        localStorage.clear();
        localStorage.setItem("nas", nas);
       
          if (data.role === "Client") {
              navigate("/client", { state: { role: "Client", nas } });
          } else if (data.role === "Employee") {
              navigate("/employee", { state: { role: "Employee", nas } });
          }
      } else {
        // Créer un compte si le NAS n'existe pas
        const createResponse = await fetch("http://localhost:8080/create-employe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nas }),
      });

      const createData = await createResponse.json();

      if (createData.success) {
          navigate("/employee", { state: { role: "Employee", nas } });
      } else {
          setError("Échec de la création du compte.");
      }
  }
} catch (err) {
  console.error("Erreur serveur :", err);
  setError("Erreur de connexion au serveur.");
}
};

  // Handle confirm button click (navigate to the next page based on the role)
  const handleConfirmSelection = () => {
  if (selectedRole) {
    // Dynamically navigate based on the selected role
    verifyNAS();
    const route = selectedRole.toLowerCase(); // e.g., "employee" or "client"
    navigate(`/${route}`, { state: { role: selectedRole } }); // Pass the selected role to the next page
  }
};


  return (
    <div className="role-selector-container">
      <div className="role-selector-card">
        <h1 className="title">Select Your Role</h1>
        <div>
        <div>
    <label>Enter your NAS:</label>
    <input
      type="text"
      value={nas}
      onChange={(e) => setNAS(e.target.value)}
      placeholder="Enter your NAS"
    />
  </div>
        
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
