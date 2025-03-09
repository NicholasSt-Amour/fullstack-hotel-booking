    SET search_path = "eHotels";
    -- Creation des tables 
    DROP TABLE IF EXISTS Contient;
    DROP TABLE IF EXISTS Commodite;
    DROP TABLE IF EXISTS Chambre_Hotel;
    DROP TABLE IF EXISTS Hotel;
    DROP TABLE IF EXISTS Bureau_Central;    
    DROP TABLE IF EXISTS Chaine_Hoteliere;

    CREATE TABLE IF NOT EXISTS Chaine_Hoteliere (
        chaine_ID INT PRIMARY KEY,
        nom VARCHAR(100) NOT NULL,
        nombre_hotel SMALLINT CHECK (nombre_hotel >= 0)
    );
    CREATE TABLE IF NOT EXISTS Bureau_Central (
        bureaux_ID INT PRIMARY KEY,
        adresse VARCHAR(255) NOT NULL,
        courriel VARCHAR(100) UNIQUE CHECK (courriel LIKE '%@%.%'),
        telephone VARCHAR(20) NOT NULL CHECK (telephone ~ '^[0-9+\- ]+$'),
        chaine_ID INT REFERENCES Chaine_Hoteliere(chaine_ID)
    );
    CREATE TABLE IF NOT EXISTS Hotel (
        hotel_ID INT PRIMARY KEY,
        nom VARCHAR(100) NOT NULL,
        nombre_chambres SMALLINT CHECK (nombre_chambres > 0),
        adresse VARCHAR(255) NOT NULL,
        telephone VARCHAR(20) NOT NULL CHECK (telephone ~ '^[0-9+\- ]+$'),
        courriel VARCHAR(100) UNIQUE CHECK (courriel LIKE '%@%.%'),
        classement SMALLINT CHECK (classement BETWEEN 1 AND 5),
        chaine_ID INT REFERENCES Chaine_Hoteliere(chaine_ID)
    );
    CREATE TABLE IF NOT EXISTS Chambre_Hotel (
        chambre_ID INT PRIMARY KEY,
        prix NUMERIC(10,2) CHECK (prix >= 0),
        type_vue VARCHAR(50),
        capacite SMALLINT CHECK (capacite > 0),
        extensible BOOLEAN DEFAULT FALSE,
        hotel_ID INT REFERENCES Hotel(hotel_ID)
    );
    CREATE TABLE IF NOT EXISTS Contient (
        nom VARCHAR(100),
        chambre_ID INT REFERENCES Chambre_Hotel(chambre_ID),
        PRIMARY KEY (nom, chambre_ID)
    );
    CREATE TABLE IF NOT EXISTS Commodite (
        nom VARCHAR(100) PRIMARY KEY,
        description TEXT
    );



    -- Insertion des chaînes hôtelières
    INSERT INTO Chaine_Hoteliere (chaine_ID, nom, nombre_hotel) VALUES
    (1, 'Marriott', 10),
    (2, 'Hilton', 12),
    (3, 'Hyatt', 9),
    (4, 'Accor', 8),
    (5, 'InterContinental', 11);

    -- Hôtels pour la chaîne Marriott
    INSERT INTO Hotel (hotel_ID, nom, nombre_chambres, adresse, telephone, courriel, classement, chaine_ID) VALUES
    (1, 'Marriott Montreal', 6, '123 rue Sainte-Catherine, Montréal', '514-555-1234', 'contact.montreal@marriott.com', 4, 1),
    (2, 'Marriott Toronto', 7, '200 Front St W, Toronto', '416-555-5678', 'contact.toronto@marriott.com', 5, 1),
    (3, 'Marriott New York', 5, '20 Times Square, New York', '212-555-7890', 'contact.newyork@marriott.com', 4, 1),
    (4, 'Marriott Miami', 6, '123 Ocean Dr, Miami', '305-555-2345', 'contact.miami@marriott.com', 5, 1),
    (5, 'Marriott Chicago', 5, '10 N Wabash Ave, Chicago', '312-555-6789', 'contact.chicago@marriott.com', 4, 1),
    (6, 'Marriott Los Angeles', 6, '900 W Olympic Blvd, Los Angeles', '323-555-9012', 'contact.losangeles@marriott.com', 3, 1),
    (7, 'Marriott San Francisco', 5, '1500 Van Ness Ave, San Francisco', '415-555-2345', 'contact.sanfrancisco@marriott.com', 4, 1),
    (8, 'Marriott Vancouver', 6, '901 Canada Pl, Vancouver', '604-555-3456', 'contact.vancouver@marriott.com', 5, 1),
    (9, 'Marriott Ottawa', 5, '100 Laurier Ave W, Ottawa', '613-555-4567', 'contact.ottawa@marriott.com', 3, 1),
    (10, 'Marriott Boston', 6, '10 Avery St, Boston', '617-555-5678', 'contact.boston@marriott.com', 4, 1);

    -- Hôtels pour la chaîne Hilton (Deux hôtels dans la même zone)
    INSERT INTO Hotel (hotel_ID, nom, nombre_chambres, adresse, telephone, courriel, classement, chaine_ID) VALUES
    (11, 'Hilton Toronto', 6, '145 Richmond St W, Toronto', '416-555-6789', 'contact.toronto@hilton.com', 5, 2),
    (12, 'Hilton Montreal', 7, '1250 Rue de la Montagne, Montréal', '514-555-2345', 'contact.montreal@hilton.com', 4, 2),
    (13, 'Hilton New York', 6, '1335 Avenue of the Americas, New York', '212-555-3456', 'contact.newyork@hilton.com', 5, 2),
    (14, 'Hilton Los Angeles', 5, '777 W 8th St, Los Angeles', '323-555-4567', 'contact.losangeles@hilton.com', 4, 2),
    (15, 'Hilton Chicago', 5, '720 S Michigan Ave, Chicago', '312-555-5678', 'contact.chicago@hilton.com', 4, 2),
    (16, 'Hilton Miami', 6, '1601 Collins Ave, Miami', '305-555-6789', 'contact.miami@hilton.com', 5, 2),
    (17, 'Hilton San Francisco', 5, '333 O’Farrell St, San Francisco', '415-555-7890', 'contact.sanfrancisco@hilton.com', 3, 2),
    (18, 'Hilton Vancouver', 6, '433 Robson St, Vancouver', '604-555-8901', 'contact.vancouver@hilton.com', 4, 2),
    (19, 'Hilton Ottawa', 5, '100 Queen St, Ottawa', '613-555-1234', 'contact.ottawa@hilton.com', 3, 2),
    (20, 'Hilton Boston', 6, '89 Broad St, Boston', '617-555-2345', 'contact.boston@hilton.com', 4, 2);

    -- Hôtels pour la chaîne Hyatt 
    INSERT INTO Hotel (hotel_ID, nom, nombre_chambres, adresse, telephone, courriel, classement, chaine_ID) VALUES
    (21, 'Hyatt New York', 5, '153 W 57th St, New York', '212-555-7891', 'contact.newyork@hyatt.com', 5, 3),
    (22, 'Hyatt Toronto', 6, '370 King St W, Toronto', '416-555-8901', 'contact.toronto@hyatt.com', 4, 3),
    (23, 'Hyatt Montreal', 5, '1250 Blvd de Maisonneuve O, Montréal', '514-555-1234', 'contact.montreal@hyatt.com', 4, 3),
    (24, 'Hyatt Chicago', 6, '151 E Wacker Dr, Chicago', '312-555-2345', 'contact.chicago@hyatt.com', 4, 3),
    (25, 'Hyatt Miami', 5, '400 SE 2nd Ave, Miami', '305-555-3456', 'contact.miami@hyatt.com', 3, 3),
    (26, 'Hyatt San Francisco', 6, '333 O’Farrell St, San Francisco', '415-555-4567', 'contact.sanfrancisco@hyatt.com', 5, 3),
    (27, 'Hyatt Vancouver', 5, '655 Burrard St, Vancouver', '604-555-5678', 'contact.vancouver@hyatt.com', 4, 3),
    (28, 'Hyatt Los Angeles', 5, '1200 W 7th St, Los Angeles', '323-555-6789', 'contact.losangeles@hyatt.com', 4, 3),
    (29, 'Hyatt Ottawa', 5, '100 Elgin St, Ottawa', '613-555-7890', 'contact.ottawa@hyatt.com', 3, 3);

    -- Hôtels pour la chaîne Accor
    INSERT INTO Hotel (hotel_ID, nom, nombre_chambres, adresse, telephone, courriel, classement, chaine_ID) VALUES
    (30, 'Ibis Montreal', 5, '1122 Rue St-Denis, Montréal', '514-555-6789', 'contact.montreal@accor.com', 3, 4),
    (31, 'Ibis Toronto', 6, '200 Front St W, Toronto', '416-555-1234', 'contact.toronto@accor.com', 4, 4),
    (32, 'Ibis New York', 5, '123 W 53rd St, New York', '212-555-2345', 'contact.newyork@accor.com', 3, 4),
    (33, 'Ibis Los Angeles', 5, '5315 E 7th St, Los Angeles', '323-555-3456', 'contact.losangeles@accor.com', 4, 4),
    (34, 'Ibis San Francisco', 5, '2800 Jones St, San Francisco', '415-555-4567', 'contact.sanfrancisco@accor.com', 3, 4),
    (35, 'Ibis Miami', 6, '1776 Collins Ave, Miami', '305-555-5678', 'contact.miami@accor.com', 4, 4),
    (36, 'Ibis Chicago', 5, '44 E Ontario St, Chicago', '312-555-6789', 'contact.chicago@accor.com', 3, 4),
    (37, 'Ibis Vancouver', 5, '1122 Burrard St, Vancouver', '604-555-7890', 'contact.vancouver@accor.com', 4, 4);

    -- Hôtels pour la chaîne InterContinental 
    INSERT INTO Hotel (hotel_ID, nom, nombre_chambres, adresse, telephone, courriel, classement, chaine_ID) VALUES
    (38, 'InterContinental New York', 6, '300 Park Ave, New York', '212-555-8901', 'contact.newyork@intercontinental.com', 5, 5),
    (39, 'InterContinental Toronto', 6, '225 Front St W, Toronto', '416-555-1234', 'contact.toronto@intercontinental.com', 5, 5),
    (40, 'InterContinental Montreal', 5, '360 Rue Saint-Antoine O, Montréal', '514-555-2345', 'contact.montreal@intercontinental.com', 4, 5),
    (41, 'InterContinental Chicago', 5, '505 N Michigan Ave, Chicago', '312-555-3456', 'contact.chicago@intercontinental.com', 5, 5),
    (42, 'InterContinental Los Angeles', 5, '900 Wilshire Blvd, Los Angeles', '323-555-4567', 'contact.losangeles@intercontinental.com', 4, 5),
    (43, 'InterContinental San Francisco', 6, '888 Howard St, San Francisco', '415-555-5678', 'contact.sanfrancisco@intercontinental.com', 5, 5),
    (44, 'InterContinental Miami', 6, '100 Chopin Plaza, Miami', '305-555-6789', 'contact.miami@intercontinental.com', 5, 5),
    (45, 'InterContinental Vancouver', 6, '900 Burrard St, Vancouver', '604-555-7890', 'contact.vancouver@intercontinental.com', 4, 5);

    -- Hôtels pour la chaîne Marriott
    -- Marriott Montreal
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (6, 100.00, 'Vue sur la ville', 1, FALSE, 1),
    (7, 150.00, 'Vue sur la ville', 2, TRUE, 1),
    (8, 200.00, 'Vue sur la ville', 3, TRUE, 1),
    (9, 250.00, 'Vue sur la ville', 4, FALSE, 1),
    (10, 300.00, 'Vue sur la ville', 5, FALSE, 1);

    -- Marriott Toronto
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (11, 110.00, 'Vue sur la ville', 1, FALSE, 2),
    (12, 160.00, 'Vue sur la ville', 2, FALSE, 2),
    (13, 210.00, 'Vue sur la ville', 3, FALSE, 2),
    (14, 260.00, 'Vue sur la ville', 4, TRUE, 2),
    (15, 310.00, 'Vue sur la ville', 5, TRUE, 2);

    -- Marriott New York
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (16, 120.00, 'Vue sur la ville', 1, TRUE, 3),
    (17, 170.00, 'Vue sur la ville', 2, TRUE, 3),
    (18, 220.00, 'Vue sur la ville', 3, FALSE, 3),
    (19, 270.00, 'Vue sur la ville', 4, FALSE, 3),
    (20, 320.00, 'Vue sur la ville', 5, FALSE, 3);

    -- Marriott Miami
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (21, 130.00, 'Vue sur la mer', 1, FALSE, 4),
    (22, 180.00, 'Vue sur la mer', 2, FALSE, 4),
    (23, 230.00, 'Vue sur la mer', 3, TRUE, 4),
    (24, 280.00, 'Vue sur la mer', 4, TRUE, 4),
    (25, 330.00, 'Vue sur la mer', 5, FALSE, 4);

    -- Marriott Chicago
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (26, 140.00, 'Vue sur la ville', 1, FALSE, 5),
    (27, 190.00, 'Vue sur la ville', 2, FALSE, 5),
    (28, 240.00, 'Vue sur la ville', 3, FALSE, 5),
    (29, 290.00, 'Vue sur la ville', 4, TRUE, 5),
    (30, 340.00, 'Vue sur la ville', 5, TRUE, 5);

    -- Marriott Los Angeles
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (31, 150.00, 'Vue sur la mer', 1, FALSE, 6),
    (32, 200.00, 'Vue sur la mer', 2, TRUE, 6),
    (33, 250.00, 'Vue sur la mer', 3, TRUE, 6),
    (34, 300.00, 'Vue sur la mer', 4, FALSE, 6),
    (35, 350.00, 'Vue sur la mer', 5, FALSE, 6);

    -- Marriott San Francisco
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (36, 160.00, 'Vue sur la ville', 1, TRUE, 7),
    (37, 210.00, 'Vue sur la ville', 2, TRUE, 7),
    (38, 260.00, 'Vue sur la ville', 3, FALSE, 7),
    (39, 310.00, 'Vue sur la ville', 4, FALSE, 7),
    (40, 360.00, 'Vue sur la ville', 5, FALSE, 7);

    -- Marriott Vancouver
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (41, 170.00, 'Vue sur la mer', 1, TRUE, 8),
    (42, 220.00, 'Vue sur la mer', 2, TRUE, 8),
    (43, 270.00, 'Vue sur la mer', 3, FALSE, 8),
    (44, 320.00, 'Vue sur la mer', 4, FALSE, 8),
    (45, 370.00, 'Vue sur la mer', 5, FALSE, 8);

    -- Marriott Ottawa
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (46, 180.00, 'Vue sur la ville', 1, FALSE, 9),
    (47, 230.00, 'Vue sur la ville', 2, FALSE, 9),
    (48, 280.00, 'Vue sur la ville', 3, TRUE, 9),
    (49, 330.00, 'Vue sur la ville', 4, TRUE, 9),
    (50, 380.00, 'Vue sur la ville', 5, FALSE, 9);

    -- Marriott Boston
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (51, 190.00, 'Vue sur la ville', 1, TRUE, 10),
    (52, 240.00, 'Vue sur la ville', 2, TRUE, 10),
    (53, 290.00, 'Vue sur la ville', 3, FALSE, 10),
    (54, 340.00, 'Vue sur la ville', 4, FALSE, 10),
    (55, 390.00, 'Vue sur la ville', 5, FALSE, 10);

    -- Hôtels pour la chaîne Hilton
    -- Hilton Toronto
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (56, 200.00, 'Vue sur la ville', 1, FALSE, 11),
    (57, 250.00, 'Vue sur la ville', 2, FALSE, 11),
    (58, 300.00, 'Vue sur la ville', 3, TRUE, 11),
    (59, 350.00, 'Vue sur la ville', 4, TRUE, 11),
    (60, 400.00, 'Vue sur la ville', 5, FALSE, 11);

    -- Hilton Montreal
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (61, 210.00, 'Vue sur la ville', 1, FALSE, 12),
    (62, 260.00, 'Vue sur la ville', 2, FALSE, 12),
    (63, 310.00, 'Vue sur la ville', 3, TRUE, 12),
    (64, 360.00, 'Vue sur la ville', 4, TRUE, 12),
    (65, 410.00, 'Vue sur la ville', 5, FALSE, 12);

    -- Hilton New York
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (66, 220.00, 'Vue sur la ville', 1, TRUE, 13),
    (67, 270.00, 'Vue sur la ville', 2, TRUE, 13),
    (68, 320.00, 'Vue sur la ville', 3, FALSE, 13),
    (69, 370.00, 'Vue sur la ville', 4, FALSE, 13),
    (70, 420.00, 'Vue sur la ville', 5, FALSE, 13);

    -- Hilton Los Angeles
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (71, 230.00, 'Vue sur la mer', 1, FALSE, 14),
    (72, 280.00, 'Vue sur la mer', 2, TRUE, 14),
    (73, 330.00, 'Vue sur la mer', 3, TRUE, 14),
    (74, 380.00, 'Vue sur la mer', 4, FALSE, 14),
    (75, 430.00, 'Vue sur la mer', 5, FALSE, 14);

    -- Hilton Chicago
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID) VALUES
    (76, 240.00, 'Vue sur la ville', 1, TRUE, 15),
    (77, 290.00, 'Vue sur la ville', 2, TRUE, 15),
    (78, 340.00, 'Vue sur la ville', 3, FALSE, 15),
    (79, 390.00, 'Vue sur la ville', 4, FALSE, 15),
    (80, 440.00, 'Vue sur la ville', 5, FALSE, 15);
