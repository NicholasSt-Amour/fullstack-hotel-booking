SET search_path = "public";

DROP TABLE IF EXISTS personne;
DROP TABLE IF EXISTS adresse;
DROP TABLE IF EXISTS supervise;
DROP TABLE IF EXISTS employe;
DROP TABLE IF EXISTS client;
DROP TABLE IF EXISTS gere;
DROP TABLE IF EXISTS performe;
DROP TABLE IF EXISTS role;

CREATE TABLE employe (
    NAS CHAR(15),
    PRIMARY KEY (NAS)
);

CREATE TABLE client (
    NAS CHAR(15),
    date_enregistrement DATE NOT NULL,
    PRIMARY KEY (NAS)
);

CREATE TABLE role (
    role_ID INT GENERATED ALWAYS AS IDENTITY,
    description TEXT,
    PRIMARY KEY (role_ID)
);

CREATE TABLE personne (
    NAS CHAR(15),
    nom VARCHAR(50) NOT NULL,
    prenom VARCHAR(50) NOT NULL,
    adresse VARCHAR(255),
    PRIMARY KEY (NAS)
);

CREATE TABLE adresse (
    nombre SMALLINT,
    rue VARCHAR(100),
    ville VARCHAR(100),
    pays VARCHAR(50)
);

CREATE TABLE supervise (
    gestionaire_ID CHAR(15),
    employe_ID CHAR(15),
    PRIMARY KEY (gestionaire_ID, employe_ID),
    FOREIGN KEY (gestionaire_ID) REFERENCES employe(NAS)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    FOREIGN KEY (employe_ID) REFERENCES employe(NAS)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

CREATE TABLE gere (
    hotel_ID INT,
    gestionaire_ID CHAR(15),
    PRIMARY KEY (hotel_ID, gestionaire_ID),
    FOREIGN KEY (hotel_ID) REFERENCES hotel(hotel_ID)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    FOREIGN KEY (gestionaire_ID) REFERENCES employe(NAS)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

CREATE TABLE performe (
    employe_ID CHAR(15),
    role_ID INT,
    PRIMARY KEY (employe_ID, role_ID),
    FOREIGN KEY (employe_ID) REFERENCES employe(NAS)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    FOREIGN KEY (role_ID) REFERENCES role(role_ID)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- Liste des employés avec leurs rôles
SELECT p.nom, p.prenom, e.NAS, r.description AS role
FROM employe e
JOIN personne p ON e.NAS = p.NAS
JOIN performe pe ON e.NAS = pe.employe_ID
JOIN role r ON pe.role_ID = r.role_ID;

-- Nombre d'employés par hôtel
SELECT g.hotel_ID, COUNT(s.employe_ID) AS nombre_employes
FROM gere g
LEFT JOIN supervise s ON g.gestionaire_ID = s.gestionaire_ID
GROUP BY g.hotel_ID;

CREATE OR REPLACE FUNCTION check_hotel_existence()
RETURNS TRIGGER AS $$
BEGIN
    -- Vérifier si l'hôtel existe dans la table Hotel
    IF NOT EXISTS (SELECT 1 FROM Hotel WHERE hotel_ID = NEW.hotel_ID) THEN
        RAISE EXCEPTION 'Impossible d''ajouter une chambre sans un hôtel existant';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Création du trigger
CREATE TRIGGER chambre_hotel_verification
BEFORE INSERT ON Chambre_Hotel
FOR EACH ROW
EXECUTE FUNCTION check_hotel_existence();
