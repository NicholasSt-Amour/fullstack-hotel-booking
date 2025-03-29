import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import '../style/RoleSelector.css';  // Correct relative path

const RoleSelector = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [nas, setNAS] = useState('');
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [adresse, setAdresse] = useState('');
  const [showExtraFields, setShowExtraFields] = useState(false);
  const navigate = useNavigate();
  const [err, setError] = useState("");

  // Sélection du rôle
  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  // Vérification du NAS
  const verifyNAS = async () => {
    try {
      if (selectedRole == "Employee") {
        const employeeResponse = await fetch(`http://localhost:8080/employe/${nas}`);
        const employeeData = await employeeResponse.json();

        if (employeeData.exists) {
            // If NAS belongs to an employee
            localStorage.clear();
            localStorage.setItem("nas", nas);
            navigate("/employee", { state: { role: "Employee", nas } });
            return; // Exit function after redirecting
          }
          else {
            const response = await fetch(`http://localhost:8080/NAS/${nas}`);
            const data = await response.json();
            if (data.exists) {
              // Le NAS existe déjà → on enregistre et redirige directement
              localStorage.clear();
              localStorage.setItem("nas", nas);

              const employee = await fetch(`http://localhost:8080/create-employee`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nas }),
              })
      
              await employee.json();
              
              navigate("/employee", { state: { role: "Employee", nas } });
            }
            // Le NAS n'existe pas → afficher les champs supplémentaires
            setShowExtraFields(true);
          }
        } else if (selectedRole == "Client") {

        const response = await fetch(`http://localhost:8080/NAS/${nas}`);
        const data = await response.json();

        if (data.exists) {
          // Le NAS existe déjà → on enregistre et redirige directement
          localStorage.clear();
          localStorage.setItem("nas", nas);
          navigate("/client", { state: { role: "Client", nas } });
      } else {
        // Le NAS n'existe pas → afficher les champs supplémentaires
        setShowExtraFields(true);
      }
    }
    } catch (err) {
      console.error("Erreur serveur :", err);
      setError("Erreur de connexion au serveur.");
    }
  };

  // Création du compte si le NAS n'existe pas
  const createAccount = async () => {
    try {
      if (selectedRole == "Employee") {
        const employee = await fetch(`http://localhost:8080/create-employee`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nas }),
        })

        await employee.json();
      }

      const createResponse = await fetch(`http://localhost:8080/create-person`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nas, prenom, nom, adresse }),
      });

      const createData = await createResponse.json();

      if (createData.success) {
        localStorage.clear();
        localStorage.setItem("nas", nas);
        navigate(`/${selectedRole}`, { state: { role: `${selectedRole}`, nas } });
      } else {
        setError("Échec de la création du compte.");
      }
    } catch (err) {
      console.error("Erreur serveur :", err);
      setError("Erreur de connexion au serveur.");
    }
  };

  // Gestion de la confirmation de sélection
  const handleConfirmSelection = () => {
    if (selectedRole) {
      verifyNAS();
    }
  };

  return (
    <div className="role-selector-container">
      <div className="role-selector-card">
        <h1 className="title">Sélectionnez votre rôle</h1>
        
        <div>
          <label>Entrez votre NAS :</label>
          <input
            type="text"
            value={nas}
            onChange={(e) => setNAS(e.target.value)}
            placeholder="Entrez votre NAS"
          />
        </div>

        {/* Sélection du rôle */}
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
            Vous avez sélectionné : <span className="selected-role">{selectedRole}</span>
          </p>
        )}

        <button
          onClick={handleConfirmSelection}
          disabled={!selectedRole || !nas}
          className={`confirm-button ${!selectedRole || !nas ? 'disabled' : ''}`}
        >
          Confirmer la sélection
        </button>

        {/* Si le NAS n'existe pas, afficher les champs supplémentaires */}
        {showExtraFields && (
          <div className="extra-fields">
            <h2>Créer un compte</h2>
            <label>Prénom :</label>
            <input
              type="text"
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              placeholder="Entrez votre prénom"
            />

            <label>Nom :</label>
            <input
              type="text"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="Entrez votre nom"
            />

            <label>Adresse :</label>
            <input
              type="text"
              value={adresse}
              onChange={(e) => setAdresse(e.target.value)}
              placeholder="Entrez votre adresse"
            />

            <button onClick={createAccount} className="confirm-button">
              Créer un compte
            </button>
          </div>
        )}

        {err && <p className="error-message">{err}</p>}
      </div>
    </div>
  );
};

export default RoleSelector;