import { useEffect, useState } from "react";

const UpdateInfo = () => {
    const nas = localStorage.getItem("nas");
    console.log("Le NAS dans Update est:", nas);

    const [isManager, setIsManager] = useState(false);

    useEffect(() => {
        const fetchManagedHotel = async () => {
            try {
                const response = await fetch(`http://localhost:8080/manager/${nas}`);
                const hotel = await response.json();
    
                console.log(nas, " manages ", hotel);
                if (hotel !== -1) {
                    setIsManager(true);
                }
            } catch (error) {
                console.error("Erreur lors de la récupération des détails:", error);
            }
        };
        
        fetchManagedHotel();
    }, [nas]);

    // State for form fields
    const [formData, setFormData] = useState({
        prenom: "",
        nom: "",
        adresse: "",
        prix: "",
        type_vue: "",
        capacité: "",
        extensible: false,
        superficie: "",
        hotel_nom: "",
        nombre_chambre: "",
        hotel_adresse: "",
        telephone: "",
        courriel: "",
        classement: "",
        chaine_id: "",
        ville: "",
    });

    // Handle input changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    // Handle updating the sections
    const handleUpdate = async (section) => {
        try {
            // Logic to send data to backend (for example, using fetch)
            const response = await fetch("http://localhost:8080/update", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ section, formData }),
            });
            if (!response.ok) {
                throw new Error("Failed to update data");
            }
            const result = await response.json();
            console.log(result);
        } catch (error) {
            console.error("Error during update:", error);
        }
    };

    return (
        <div className="filter-form">
            <h2>Update your information here</h2>

            {/* Section: Information Personnelle */}
            <div className="section">
                <h3>Information Personnelle</h3>
                <label>Prénom:</label>
                <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} />

                <label>Nom:</label>
                <input type="text" name="nom" value={formData.nom} onChange={handleChange} />

                <label>Adresse:</label>
                <input type="text" name="adresse" value={formData.adresse} onChange={handleChange} />

                <button onClick={() => handleUpdate("personnel")}>Update Personal Info</button>
            </div>

            {/* Section: Chambre (Only for Managers) */}
            {isManager && (
                <div className="section">
                    <h3>Chambre</h3>
                    <label>Prix:</label>
                    <input type="number" name="prix" value={formData.prix} onChange={handleChange} />

                    <label>Type de Vue:</label>
                    <input type="text" name="type_vue" value={formData.type_vue} onChange={handleChange} />

                    <label>Capacité:</label>
                    <input type="number" name="capacité" value={formData.capacité} onChange={handleChange} />

                    <label>Extensible:</label>
                    <input type="checkbox" name="extensible" checked={formData.extensible} onChange={handleChange} />

                    <label>Superficie:</label>
                    <input type="number" name="superficie" value={formData.superficie} onChange={handleChange} />

                    <button onClick={() => handleUpdate("chambre")}>Update Room Info</button>
                </div>
            )}

            {/* Section: Hotel (Only for Managers) */}
            {isManager && (
                <div className="section">
                    <h3>Hotel</h3>
                    <label>Nom:</label>
                    <input type="text" name="hotel_nom" value={formData.hotel_nom} onChange={handleChange} />

                    <label>Nombre de Chambres:</label>
                    <input type="number" name="nombre_chambre" value={formData.nombre_chambre} onChange={handleChange} />

                    <label>Adresse:</label>
                    <input type="text" name="hotel_adresse" value={formData.hotel_adresse} onChange={handleChange} />

                    <label>Téléphone:</label>
                    <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} />

                    <label>Courriel:</label>
                    <input type="email" name="courriel" value={formData.courriel} onChange={handleChange} />

                    <label>Classement:</label>
                    <input type="number" name="classement" value={formData.classement} onChange={handleChange} />

                    <label>Chaine ID:</label>
                    <input type="number" name="chaine_id" value={formData.chaine_id} onChange={handleChange} />

                    <label>Ville:</label>
                    <input type="text" name="ville" value={formData.ville} onChange={handleChange} />

                    <button onClick={() => handleUpdate("hotel")}>Update Hotel Info</button>
                </div>
            )}
        </div>
    );
};

export default UpdateInfo;