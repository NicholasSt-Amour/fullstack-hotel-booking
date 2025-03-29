    -- Creation des tables 
DROP TABLE IF EXISTS Contient CASCADE;
DROP TABLE IF EXISTS Commodite CASCADE;
DROP TABLE IF EXISTS Chambre_Hotel CASCADE;
DROP TABLE IF EXISTS Hotel CASCADE;
DROP TABLE IF EXISTS Bureau_Central CASCADE;    
DROP TABLE IF EXISTS Chaine_Hoteliere CASCADE;
DROP TABLE IF EXISTS personne CASCADE;
DROP TABLE IF EXISTS adresse CASCADE;
DROP TABLE IF EXISTS supervise CASCADE;
DROP TABLE IF EXISTS employe CASCADE;
DROP TABLE IF EXISTS client CASCADE;
DROP TABLE IF EXISTS gere CASCADE;
DROP TABLE IF EXISTS performe CASCADE;
DROP TABLE IF EXISTS role CASCADE;

drop table if exists a CASCADE;
drop table if exists probleme CASCADE;
drop table if exists evaluation CASCADE;
drop table if exists loue CASCADE;
drop table if exists location CASCADE;
drop table if exists reservation_Chambre CASCADE;
DROP TABLE IF EXISTS reservation_log CASCADE;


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
	on update cascade
	on delete cascade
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
			on update cascade
			on delete cascade,
		ville VARCHAR(100) NOT NULL
    );
    CREATE TABLE IF NOT EXISTS Chambre_Hotel (
        chambre_ID INT PRIMARY KEY,
        prix NUMERIC(10,2) CHECK (prix >= 0),
        type_vue VARCHAR(50),
        capacite SMALLINT CHECK (capacite > 0),
        extensible BOOLEAN DEFAULT FALSE,
        hotel_ID INT REFERENCES Hotel(hotel_ID)
			on update cascade
			on delete cascade,
        superficie INT CHECK (superficie >= 0)
    );

    CREATE TABLE IF NOT EXISTS Commodite (
        nom VARCHAR(100) PRIMARY KEY,
        description TEXT
    );

    CREATE TABLE IF NOT EXISTS Contient (
        nom VARCHAR(100) REFERENCES Commodite,
        chambre_ID INT REFERENCES Chambre_Hotel(chambre_ID)
            on update cascade
			on delete cascade,
        PRIMARY KEY (nom, chambre_ID)		
    );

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

create table probleme(
nom varchar(100),
description text,
primary key (nom)
);

create table a(
nom varchar(100),
chambre_ID int,
primary key (nom, chambre_ID),
foreign key (nom) references probleme(nom)
	match simple
	on update cascade
	on delete cascade,
foreign key (chambre_ID) references chambre_hotel(chambre_ID)
	on update cascade
	on delete cascade
);

create table evaluation(
evaluation_ID int generated always as identity,
classement int CHECK (classement between 1 and 5),
commentaire text,
date date not null,
hotel_ID int,
client_ID char(15),
primary key (evaluation_ID),
foreign key (hotel_ID) references hotel(hotel_ID)
	on update cascade
	on delete cascade,
foreign key (client_ID) references client(NAS)
	on update cascade
	on delete cascade
);

create table reservation_chambre(
reservation_ID int generated always as identity,
client_ID char(15),
chambre_ID int,
date_reservation date not null,
date_debut date not null,
date_fin date not null,
prix NUMERIC(10,2) CHECK (prix >= 0) not null,
status varchar(50) check (status in ('Confirmée', 'Annulée', 'En attente')),
primary key (reservation_ID),
foreign key (client_ID) references client(NAS)
	on update cascade
	on delete cascade,
foreign key (chambre_ID) references chambre_hotel(chambre_ID)
	on update cascade
	on delete cascade
);

create table reservation_log(
reservation_id int,
client_id char(15) not null,
chambre_id int not null,
date_reservation date not null,
date_debut date not null,
date_fin date not null,
prix NUMERIC(10,2) CHECK (prix >= 0) not null,
status varchar(50) check (status in ('Confirmée', 'Annulée', 'En attente')),
primary key (reservation_id)
);

DROP TRIGGER IF EXISTS reservation_log_insert ON reservation_chambre;

DROP TRIGGER IF EXISTS reservation_log_update ON reservation_chambre;

DROP FUNCTION IF EXISTS reservation_log_insert();

DROP FUNCTION IF EXISTS reservation_log_update();

create function reservation_log_insert()
returns trigger
LANGUAGE PLPGSQL
AS $$
BEGIN
INSERT INTO reservation_log (reservation_id, client_id, chambre_id, date_reservation, date_debut, date_fin, prix, status)
VALUES (NEW.reservation_id, NEW.client_id, NEW.chambre_id, NEW.date_reservation, NEW.date_debut, NEW.date_fin, NEW.prix, NEW.status);
RETURN NEW;
END;
$$;

create function reservation_log_update()
returns trigger
LANGUAGE PLPGSQL
AS $$
BEGIN
UPDATE reservation_log
    SET client_id = NEW.client_id,
        chambre_id = NEW.chambre_id,
        date_reservation = NEW.date_reservation,
        date_debut = NEW.date_debut,
        date_fin = NEW.date_fin,
        prix = NEW.prix,
        status = NEW.status
    WHERE reservation_id = NEW.reservation_id;
	RETURN NEW;
END;
$$;

create trigger reservation_log_insert
AFTER INSERT ON reservation_chambre
FOR EACH ROW
EXECUTE FUNCTION reservation_log_insert();

create trigger reservation_log_update
AFTER UPDATE ON reservation_chambre
FOR EACH ROW
EXECUTE FUNCTION reservation_log_update();


create table location(
location_ID int generated always as identity,
date_debut date not null,
date_fin date not null,
montant_total Numeric(10, 2) check (montant_total >= 0),
methode_paiement varchar(50) check (methode_paiement in ('Carte de crédit', 'Espèces', 'Virement bancaire')),
status_payement varchar(50) check (status_payement in ('Payé', 'En attente', 'Annulé')),
client_ID char(15),
chambre_ID int,
employe_ID char(15),
reservation_ID int,
primary key (location_ID),
foreign key (client_ID) references client(NAS)
	on update cascade
	on delete cascade,
foreign key (chambre_ID) references chambre_Hotel(chambre_ID)
	on update cascade
	on delete cascade,
foreign key (employe_ID) references employe(NAS)
	on update cascade
	on delete cascade,
foreign key (reservation_ID) references reservation_chambre(reservation_ID)
	on update cascade
	on delete cascade
);

create table loue(
chambre_ID int,
location_ID int,
primary key (chambre_ID, location_ID),
foreign key (chambre_ID) references chambre_hotel(chambre_ID)
	on update cascade
	on delete cascade,
foreign key (location_ID) references location(location_ID)
	on update cascade
	on delete cascade
);

    -- Insertion des chaînes hôtelières
    INSERT INTO Chaine_Hoteliere (chaine_ID, nom, nombre_hotel) VALUES
    (1, 'Marriott', 10),
    (2, 'Hilton', 12),
    (3, 'Hyatt', 9),
    (4, 'Accor', 8),
    (5, 'InterContinental', 11);

    -- Hôtels pour la chaîne Marriott
    INSERT INTO Hotel (hotel_ID, nom, nombre_chambres, adresse, telephone, courriel, classement, chaine_ID, ville) VALUES
    (1, 'Marriott Montreal', 6, '123 rue Sainte-Catherine, Montréal', '514-555-1234', 'contact.montreal@marriott.com', 4, 1, 'Montreal'),
    (2, 'Marriott Toronto', 7, '200 Front St W, Toronto', '416-555-5678', 'contact.toronto@marriott.com', 5, 1, 'Toronto'),
    (3, 'Marriott New York', 5, '20 Times Square, New York', '212-555-7890', 'contact.newyork@marriott.com', 4, 1, 'New York'),
    (4, 'Marriott Miami', 6, '123 Ocean Dr, Miami', '305-555-2345', 'contact.miami@marriott.com', 5, 1, 'Miami'),
    (5, 'Marriott Chicago', 5, 'IN Wabash Ave, Chicago', '312-555-6789', 'contact.chicago@marriott.com', 4, 1, 'Chicago'),
    (6, 'Marriott Los Angeles', 6, '900 W Olympic Blvd, Los Angeles', '323-555-9012', 'contact.losangeles@marriott.com', 3, 1, 'Los Angeles'),
    (7, 'Marriott San Francisco', 5, '1500 Van Ness Ave, San Francisco', '415-555-2345', 'contact.sanfrancisco@marriott.com', 4, 1, 'San Francisco'),
    (8, 'Marriott Vancouver', 6, '901 Canada Pl, Vancouver', '604-555-3456', 'contact.vancouver@marriott.com', 5, 1, 'Vancouver'),
    (9, 'Marriott Ottawa', 5, '100 Laurier Ave W, Ottawa', '613-555-4567', 'contact.ottawa@marriott.com', 3, 1, 'Ottawa'),
    (10, 'Marriott Boston', 6, '10 Avery St, Boston', '617-555-5678', 'contact.boston@marriott.com', 4, 1, 'Boston');

    -- Hôtels pour la chaîne Hilton (Deux hôtels dans la même zone)
    INSERT INTO Hotel (hotel_ID, nom, nombre_chambres, adresse, telephone, courriel, classement, chaine_ID, ville) VALUES
    (11, 'Hilton Toronto', 6, '145 Richmond St W, Toronto', '416-555-6789', 'contact.toronto@hilton.com', 5, 2, 'Toronto'),
    (12, 'Hilton Montreal', 7, '1250 Rue de la Montagne, Montréal', '514-555-2345', 'contact.montreal@hilton.com', 4, 2, 'Montreal'),
    (13, 'Hilton New York', 6, '1335 Avenue of the Americas, New York', '212-555-3456', 'contact.newyork@hilton.com', 5, 2, 'New York'),
    (14, 'Hilton Los Angeles', 5, '777 W 8th St, Los Angeles', '323-555-4567', 'contact.losangeles@hilton.com', 4, 2, 'Los Angeles'),
    (15, 'Hilton Chicago', 5, '720 S Michigan Ave, Chicago', '312-555-5678', 'contact.chicago@hilton.com', 4, 2, 'Chicago'),
    (16, 'Hilton Miami', 6, '1601 Collins Ave, Miami', '305-555-6789', 'contact.miami@hilton.com', 5, 2, 'Miami'),
    (17, 'Hilton San Francisco', 5, '333 O’Farrell St, San Francisco', '415-555-7890', 'contact.sanfrancisco@hilton.com', 3, 2, 'San Francisco'),
    (18, 'Hilton Vancouver', 6, '433 Robson St, Vancouver', '604-555-8901', 'contact.vancouver@hilton.com', 4, 2, 'Vancouver'),
    (19, 'Hilton Ottawa', 5, '100 Queen St, Ottawa', '613-555-1234', 'contact.ottawa@hilton.com', 3, 2, 'Ottawa'),
    (20, 'Hilton Boston', 6, '89 Broad St, Boston', '617-555-2345', 'contact.boston@hilton.com', 4, 2, 'Boston');

    -- Hôtels pour la chaîne Hyatt 
    INSERT INTO Hotel (hotel_ID, nom, nombre_chambres, adresse, telephone, courriel, classement, chaine_ID, ville) VALUES
    (21, 'Hyatt New York', 5, '153 W 57th St, New York', '212-555-7891', 'contact.newyork@hyatt.com', 5, 3, 'New York'),
    (22, 'Hyatt Toronto', 6, '370 King St W, Toronto', '416-555-8901', 'contact.toronto@hyatt.com', 4, 3, 'Toronto'),
    (23, 'Hyatt Montreal', 5, '1250 Blvd de Maisonneuve O, Montréal', '514-555-1234', 'contact.montreal@hyatt.com', 4, 3, 'Montreal'),
    (24, 'Hyatt Chicago', 6, '151 E Wacker Dr, Chicago', '312-555-2345', 'contact.chicago@hyatt.com', 4, 3, 'Chicago'),
    (25, 'Hyatt Miami', 5, '400 SE 2nd Ave, Miami', '305-555-3456', 'contact.miami@hyatt.com', 3, 3, 'Miami'),
    (26, 'Hyatt San Francisco', 6, '333 O’Farrell St, San Francisco', '415-555-4567', 'contact.sanfrancisco@hyatt.com', 5, 3, 'San Francisco'),
    (27, 'Hyatt Vancouver', 5, '655 Burrard St, Vancouver', '604-555-5678', 'contact.vancouver@hyatt.com', 4, 3, 'Vancouver'),
    (28, 'Hyatt Los Angeles', 5, '1200 W 7th St, Los Angeles', '323-555-6789', 'contact.losangeles@hyatt.com', 4, 3, 'Los Angeles'),
    (29, 'Hyatt Ottawa', 5, '100 Elgin St, Ottawa', '613-555-7890', 'contact.ottawa@hyatt.com', 3, 3, 'Ottawa');

    -- Hôtels pour la chaîne Accor
    INSERT INTO Hotel (hotel_ID, nom, nombre_chambres, adresse, telephone, courriel, classement, chaine_ID, ville) VALUES
    (30, 'Ibis Montreal', 5, '1122 Rue St-Denis, Montréal', '514-555-6789', 'contact.montreal@accor.com', 3, 4, 'Montreal'),
    (31, 'Ibis Toronto', 6, '200 Front St W, Toronto', '416-555-1234', 'contact.toronto@accor.com', 4, 4, 'Toronto'),
    (32, 'Ibis New York', 5, '123 W 53rd St, New York', '212-555-2345', 'contact.newyork@accor.com', 3, 4, 'New York'),
    (33, 'Ibis Los Angeles', 5, '5315 E 7th St, Los Angeles', '323-555-3456', 'contact.losangeles@accor.com', 4, 4, 'Los Angeles'),
    (34, 'Ibis San Francisco', 5, '2800 Jones St, San Francisco', '415-555-4567', 'contact.sanfrancisco@accor.com', 3, 4, 'San Francisco'),
    (35, 'Ibis Miami', 6, '1776 Collins Ave, Miami', '305-555-5678', 'contact.miami@accor.com', 4, 4, 'Miami'),
    (36, 'Ibis Chicago', 5, '44 E Ontario St, Chicago', '312-555-6789', 'contact.chicago@accor.com', 3, 4, 'Chicago'),
    (37, 'Ibis Vancouver', 5, '1122 Burrard St, Vancouver', '604-555-7890', 'contact.vancouver@accor.com', 4, 4, 'Vancouver');

    -- Hôtels pour la chaîne InterContinental 
    INSERT INTO Hotel (hotel_ID, nom, nombre_chambres, adresse, telephone, courriel, classement, chaine_ID, ville) VALUES
    (38, 'InterContinental New York', 6, '300 Park Ave, New York', '212-555-8901', 'contact.newyork@intercontinental.com', 5, 5, 'New York'),
    (39, 'InterContinental Toronto', 6, '225 Front St W, Toronto', '416-555-1234', 'contact.toronto@intercontinental.com', 5, 5, 'Toronto'),
    (40, 'InterContinental Montreal', 5, '360 Rue Saint-Antoine O, Montréal', '514-555-2345', 'contact.montreal@intercontinental.com', 4, 5, 'Montreal'),
    (41, 'InterContinental Chicago', 5, '505 N Michigan Ave, Chicago', '312-555-3456', 'contact.chicago@intercontinental.com', 5, 5, 'Chicago'),
    (42, 'InterContinental Los Angeles', 5, '900 Wilshire Blvd, Los Angeles', '323-555-4567', 'contact.losangeles@intercontinental.com', 4, 5, 'Los Angeles'),
    (43, 'InterContinental San Francisco', 6, '888 Howard St, San Francisco', '415-555-5678', 'contact.sanfrancisco@intercontinental.com', 5, 5, 'San Francisco'),
    (44, 'InterContinental Miami', 6, '100 Chopin Plaza, Miami', '305-555-6789', 'contact.miami@intercontinental.com', 5, 5, 'Miami'),
    (45, 'InterContinental Vancouver', 6, '900 Burrard St, Vancouver', '604-555-7890', 'contact.vancouver@intercontinental.com', 4, 5, 'Vancouver');

    -- Hôtels pour la chaîne Marriott
    -- Marriott Montreal
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (6, 100.00, 'Vue sur la ville', 1, FALSE, 1, 15),
    (7, 150.00, 'Vue sur la ville', 2, TRUE, 1, 22),
    (8, 200.00, 'Vue sur la ville', 3, TRUE, 1, 24),
    (9, 250.00, 'Vue sur la ville', 4, FALSE, 1, 37),
    (10, 300.00, 'Vue sur la ville', 5, FALSE, 1, 46);

    -- Marriott Toronto
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (11, 110.00, 'Vue sur la ville', 1, FALSE, 2, 17),
    (12, 160.00, 'Vue sur la ville', 2, FALSE, 2, 22),
    (13, 210.00, 'Vue sur la ville', 3, FALSE, 2, 37),
    (14, 260.00, 'Vue sur la ville', 4, TRUE, 2, 29),
    (15, 310.00, 'Vue sur la ville', 5, TRUE, 2, 44);

    -- Marriott New York
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (16, 120.00, 'Vue sur la ville', 1, TRUE, 3, 11),
    (17, 170.00, 'Vue sur la ville', 2, TRUE, 3, 18),
    (18, 220.00, 'Vue sur la ville', 3, FALSE, 3, 22),
    (19, 270.00, 'Vue sur la ville', 4, FALSE, 3, 28),
    (20, 320.00, 'Vue sur la ville', 5, FALSE, 3, 32);

    -- Marriott Miami
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (21, 130.00, 'Vue sur la mer', 1, FALSE, 4, 15),
    (22, 180.00, 'Vue sur la mer', 2, FALSE, 4, 24),
    (23, 230.00, 'Vue sur la mer', 3, TRUE, 4, 28),
    (24, 280.00, 'Vue sur la mer', 4, TRUE, 4, 38),
    (25, 330.00, 'Vue sur la mer', 5, FALSE, 4, 43);

    -- Marriott Chicago
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (26, 140.00, 'Vue sur la ville', 1, FALSE, 5, 19),
    (27, 190.00, 'Vue sur la ville', 2, FALSE, 5, 23),
    (28, 240.00, 'Vue sur la ville', 3, FALSE, 5, 28),
    (29, 290.00, 'Vue sur la ville', 4, TRUE, 5, 33),
    (30, 340.00, 'Vue sur la ville', 5, TRUE, 5, 44);

    -- Marriott Los Angeles
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (31, 150.00, 'Vue sur la mer', 1, FALSE, 6, 8),
    (32, 200.00, 'Vue sur la mer', 2, TRUE, 6, 12),
    (33, 250.00, 'Vue sur la mer', 3, TRUE, 6, 21),
    (34, 300.00, 'Vue sur la mer', 4, FALSE, 6, 29),
    (35, 350.00, 'Vue sur la mer', 5, FALSE, 6, 34);

    -- Marriott San Francisco
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (36, 160.00, 'Vue sur la ville', 1, TRUE, 7, 24),
    (37, 210.00, 'Vue sur la ville', 2, TRUE, 7, 28),
    (38, 260.00, 'Vue sur la ville', 3, FALSE, 7, 31),
    (39, 310.00, 'Vue sur la ville', 4, FALSE, 7, 39),
    (40, 360.00, 'Vue sur la ville', 5, FALSE, 7, 41);

    -- Marriott Vancouver
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (41, 170.00, 'Vue sur la mer', 1, TRUE, 8, 21),
    (42, 220.00, 'Vue sur la mer', 2, TRUE, 8, 29),
    (43, 270.00, 'Vue sur la mer', 3, FALSE, 8, 33),
    (44, 320.00, 'Vue sur la mer', 4, FALSE, 8, 35),
    (45, 370.00, 'Vue sur la mer', 5, FALSE, 8, 41);

    -- Marriott Ottawa
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (46, 180.00, 'Vue sur la ville', 1, FALSE, 9, 18),
    (47, 230.00, 'Vue sur la ville', 2, FALSE, 9, 24),
    (48, 280.00, 'Vue sur la ville', 3, TRUE, 9, 29),
    (49, 330.00, 'Vue sur la ville', 4, TRUE, 9, 34),
    (50, 380.00, 'Vue sur la ville', 5, FALSE, 9, 46);

    -- Marriott Boston
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (51, 190.00, 'Vue sur la ville', 1, TRUE, 10, 17),
    (52, 240.00, 'Vue sur la ville', 2, TRUE, 10, 19),
    (53, 290.00, 'Vue sur la ville', 3, FALSE, 10, 25),
    (54, 340.00, 'Vue sur la ville', 4, FALSE, 10, 25),
    (55, 390.00, 'Vue sur la ville', 5, FALSE, 10, 34);

    -- Hôtels pour la chaîne Hilton
    -- Hilton Toronto
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (56, 200.00, 'Vue sur la ville', 1, FALSE, 11, 20),
    (57, 250.00, 'Vue sur la ville', 2, FALSE, 11, 26),
    (58, 300.00, 'Vue sur la ville', 3, TRUE, 11, 31),
    (59, 350.00, 'Vue sur la ville', 4, TRUE, 11, 45),
    (60, 400.00, 'Vue sur la ville', 5, FALSE, 11, 50);

    -- Hilton Montreal
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (61, 210.00, 'Vue sur la ville', 1, FALSE, 12, 22),
    (62, 260.00, 'Vue sur la ville', 2, FALSE, 12, 22),
    (63, 310.00, 'Vue sur la ville', 3, TRUE, 12, 27),
    (64, 360.00, 'Vue sur la ville', 4, TRUE, 12, 35),
    (65, 410.00, 'Vue sur la ville', 5, FALSE, 12, 47);

    -- Hilton New York
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (66, 220.00, 'Vue sur la ville', 1, TRUE, 13, 18),
    (67, 270.00, 'Vue sur la ville', 2, TRUE, 13, 19),
    (68, 320.00, 'Vue sur la ville', 3, FALSE, 13, 22),
    (69, 370.00, 'Vue sur la ville', 4, FALSE, 13, 24),
    (70, 420.00, 'Vue sur la ville', 5, FALSE, 13, 27);

    -- Hilton Los Angeles
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (71, 230.00, 'Vue sur la mer', 1, FALSE, 14, 15),
    (72, 280.00, 'Vue sur la mer', 2, TRUE, 14, 25),
    (73, 330.00, 'Vue sur la mer', 3, TRUE, 14, 33),
    (74, 380.00, 'Vue sur la mer', 4, FALSE, 14, 38),
    (75, 430.00, 'Vue sur la mer', 5, FALSE, 14, 42);

    -- Hilton Chicago
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (76, 240.00, 'Vue sur la ville', 1, TRUE, 15, 18),
    (77, 290.00, 'Vue sur la ville', 2, TRUE, 15,28),
    (78, 340.00, 'Vue sur la ville', 3, FALSE, 15,33),
    (79, 390.00, 'Vue sur la ville', 4, FALSE, 15,45),
    (80, 440.00, 'Vue sur la ville', 5, FALSE, 15,50);

    -- Autres Hôtels
    INSERT INTO Chambre_Hotel (chambre_ID, prix, type_vue, capacite, extensible, hotel_ID, superficie) VALUES
    (81, 200.00, 'Vue sur la ville', 1, FALSE, 16, 20),
    (82, 250.00, 'Vue sur la ville', 2, FALSE, 17, 26),
    (83, 300.00, 'Vue sur la ville', 3, TRUE, 18, 31),
    (84, 350.00, 'Vue sur la ville', 4, TRUE, 19, 45),
    (85, 400.00, 'Vue de montagne', 5, FALSE, 20, 50),
    (86, 210.00, 'Vue sur la ville', 1, FALSE, 21, 22),
    (87, 260.00, 'Vue sur la ville', 2, FALSE, 22, 22),
    (88, 310.00, 'Vue de montagne', 3, TRUE, 23, 27),
    (89, 360.00, 'Vue sur la ville', 4, TRUE, 24, 35),
    (90, 410.00, 'Vue de montagne', 5, FALSE, 25, 47),
    (91, 220.00, 'Vue sur la ville', 1, TRUE, 26, 18),
    (92, 270.00, 'Vue sur la ville', 2, TRUE, 27, 19),
    (93, 320.00, 'Vue de montagne', 3, FALSE, 28, 22),
    (94, 370.00, 'Vue sur la ville', 4, FALSE, 29, 24),
    (95, 420.00, 'Vue sur la ville', 5, FALSE, 30, 27),
    (96, 230.00, 'Vue sur la mer', 1, FALSE, 31, 15),
    (97, 280.00, 'Vue sur la mer', 2, TRUE, 32, 25),
    (98, 330.00, 'Vue sur la mer', 3, TRUE, 33, 33),
    (99, 380.00, 'Vue sur la mer', 4, FALSE, 34, 38),
    (100, 430.00, 'Vue sur la mer', 5, FALSE, 35, 42),
    (101, 240.00, 'Vue de montagne', 1, TRUE, 36, 18),
    (102, 290.00, 'Vue sur la ville', 2, TRUE, 37, 28),
    (103, 340.00, 'Vue sur la ville', 3, FALSE, 38, 33),
    (104, 390.00, 'Vue sur la ville', 4, FALSE, 39, 45),
    (105, 430.00, 'Vue sur la mer', 5, FALSE, 40, 42),
    (106, 240.00, 'Vue de montagne', 1, TRUE, 41, 18),
    (107, 290.00, 'Vue sur la ville', 2, TRUE, 42, 28),
    (108, 340.00, 'Vue sur la ville', 3, FALSE, 43, 33),
    (109, 390.00, 'Vue sur la ville', 4, FALSE, 44, 45),
    (110, 240.00, 'Vue de montagne', 1, TRUE, 45, 18);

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

update chambre_hotel
set superficie = FLOOR(RANDOM()*41 + 10);

INSERT INTO probleme (nom, description)
VALUES 
('Fuite d''eau', 'Un robinet qui coule, une canalisation qui fuit ou une infiltration d''eau au plafond.'),
('Problèmes de chauffage/climatisation', 'Radiateur en panne, climatisation qui ne refroidit pas ou mauvaise isolation thermique.'),
('Présence d''insectes ou de nuisibles', 'Punaises de lit, cafards ou rongeurs.'),
('Mobilier ou équipement endommagé', 'Lit cassé, chaise bancale ou télévision hors service.'),
('Serrure défectueuse', 'Porte qui ne ferme pas bien, clé qui ne fonctionne pas ou carte magnétique invalide.'),
('Rideaux ou volets cassés', 'Impossible de bloquer la lumière ou de préserver son intimité.');

INSERT INTO a (nom, chambre_id)
VALUES
('Fuite d''eau', 6),
('Fuite d''eau', 17),
('Problèmes de chauffage/climatisation', 7),
('Problèmes de chauffage/climatisation', 41),
('Problèmes de chauffage/climatisation', 21),
('Problèmes de chauffage/climatisation', 17),
('Présence d''insectes ou de nuisibles', 11),
('Présence d''insectes ou de nuisibles', 16),
('Mobilier ou équipement endommagé', 7),
('Mobilier ou équipement endommagé', 36),
('Mobilier ou équipement endommagé', 26),
('Serrure défectueuse', 11),
('Serrure défectueuse', 12),
('Rideaux ou volets cassés', 11),
('Rideaux ou volets cassés', 21);

INSERT INTO commodite (nom, description) VALUES 
('Wi-Fi gratuit', 'Accès Internet haut débit gratuit disponible dans la chambre.'),
('Climatisation', 'Chambre équipée d''un climatiseur réglable pour un confort optimal.'),
('Télévision', 'Télévision avec chaînes câblées et services de streaming disponibles.'),
('Mini-bar', 'Réfrigérateur avec boissons et collations payantes.'),
('Salle de bain privée', 'Salle de bain avec douche, baignoire et articles de toilette inclus.'),
('Service de chambre', 'Possibilité de commander repas et boissons directement en chambre.'),
('Coffre-fort', 'Coffre-fort pour ranger les objets de valeur en toute sécurité.'),
('Machine à café', 'Machine à café avec dosettes incluses pour un café dès le réveil.'),
('Balcon', 'Chambre avec balcon privé offrant une belle vue.'),
('Lit King Size', 'Grand lit confortable pour un sommeil optimal.'),
('Bureau de travail', 'Espace dédié avec bureau et chaise ergonomique.'),
('Jacuzzi', 'Baignoire spa privée pour un moment de détente.'),
('Piscine privée', 'Accès exclusif à une piscine directement depuis la chambre.'),
('Accès PMR', 'Chambre adaptée aux personnes à mobilité réduite.');

INSERT INTO contient (nom, chambre_id)
	SELECT DISTINCT
    	(ARRAY['Wi-Fi gratuit', 'Climatisation', 'Télévision', 'Mini-bar', 'Salle de bain privée', 
        	'Service de chambre', 'Coffre-fort', 'Machine à café', 'Balcon', 'Lit King Size', 
        	'Bureau de travail', 'Jacuzzi', 'Piscine privée', 'Accès PMR']
    	)[FLOOR(RANDOM() * 14) + 1] as nom, -- Sélection aléatoire d'une commodité
    	FLOOR(RANDOM() * (110 - 6 + 1)) + 6 as chambre_id -- Sélection aléatoire d'un chambre_id entre 6 et 110
	FROM generate_series(1, 400);

INSERT INTO personne (nas, nom, prenom, adresse)
VALUES (1, 'Ottawa', 'Université', '75 Laurier Ave E, Ottawa, ON K1N 6N5');

INSERT INTO employe (nas)
VALUES (1);

INSERT INTO client (nas, date_enregistrement)
VALUES (1, CURRENT_DATE);

INSERT INTO gere (hotel_id, gestionaire_id)
VALUES (1, 1);

--indexes
CREATE INDEX idx_reservation_chambre_dates ON reservation_chambre(chambre_ID, date_debut, date_fin);
CREATE INDEX idx_hotel_chaine ON hotel(chaine_ID);
CREATE INDEX idx_chambre_hotel_hotelID_capacite ON chambre_hotel(hotel_ID, capacite);

--View 1 
CREATE VIEW nombre_chambres_disponibles_par_zone AS
SELECT 
    H.ville,
    COUNT(C.chambre_ID) AS nombre_chambres_disponibles
FROM 
    chambre_hotel C
JOIN 
    hotel H ON C.hotel_ID = H.hotel_ID
LEFT JOIN 
    reservation_chambre R ON C.chambre_ID = R.chambre_ID
    AND (
        R.date_debut BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '30 days'
        OR R.date_fin BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '30 days'
    )
WHERE
    R.reservation_ID IS NULL
GROUP BY 
    H.ville;

--View 2 
CREATE VIEW capacite_chambres_hotel_specifique AS
SELECT 
    C.chambre_ID,
    C.capacite,
    H.nom AS hotel_nom,
    H.hotel_ID
FROM 
    chambre_hotel C
JOIN 
    hotel H ON C.hotel_ID = H.hotel_ID;

DROP TRIGGER IF EXISTS before_insert_reservation ON reservation_chambre;

DROP FUNCTION IF EXISTS set_reservation_price();

DROP TRIGGER IF EXISTS create_client ON personne;

DROP FUNCTION IF EXISTS create_client_func();

-- -- Create the trigger function for updating price 
CREATE OR REPLACE FUNCTION set_reservation_price()
RETURNS TRIGGER AS $$
BEGIN
    SELECT prix INTO NEW.prix FROM chambre_hotel WHERE chambre_ID = NEW.chambre_ID;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER before_insert_reservation
BEFORE INSERT ON reservation_chambre
FOR EACH ROW
EXECUTE FUNCTION set_reservation_price();

CREATE OR REPLACE FUNCTION create_client_func()
RETURNS TRIGGER AS $$
BEGIN
	INSERT INTO client (nas, date_enregistrement)
	VALUES (NEW.nas, CURRENT_DATE);
	RETURN NEW;
END;
$$ LANGUAGE PLPGSQL;

CREATE TRIGGER create_client
BEFORE INSERT ON personne
FOR EACH ROW
EXECUTE FUNCTION create_client_func();