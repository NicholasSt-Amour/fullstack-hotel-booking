set search_path = "Projet";

drop table if exists a;
drop table if exists probleme;
drop table if exists evaluation;
drop table if exists loue;
drop table if exists location;
drop table if exists reservation_Chambre;

drop table if exists employe;
drop table if exists chambre_Hotel;
drop table if exists client;
drop table if exists commodite;
drop table if exists hotel;

create table employe (
NAS char(15),
Primary key (NAS)
);

create table chambre_Hotel (
chambre_ID int generated always as identity,
primary key (chambre_ID)
);

create table client (
NAS char(15),
Primary Key(NAS)
);

create table commodite(
nom varchar(100),
Primary key (nom)
);

create table hotel(
hotel_ID int generated always as identity,
primary key (hotel_ID)
);

create table a(
nom varchar(100),
chambre_ID int,
primary key (nom, chambre_ID),
foreign key (nom) references commodite(nom)
	match simple
	on update cascade
	on delete cascade,
foreign key (chambre_ID) references chambre_hotel(chambre_ID)
	on update cascade
	on delete cascade
);

create table probleme(
nom varchar(100),
desciption text,
primary key (nom)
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
date_reservation date not null,
date_debut date not null,
date_fin date not null,
status varchar(50) check (status in ('Confirmée', 'Annulée', 'En attente')),
primary key (reservation_ID)
);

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

create or replace function new_location ()
returns trigger
language PLPGSQL
as $$
Begin
	insert into location(
		date_debut, date_fin, montant_total, methode_paiement,
		status_payement, client_ID, chambre_ID, employe_ID, reservation_ID)
	values(
	new.date_debut, new.date_fin, new.montant_total, new.methode_paiement,
	'En attente', new.client_ID, new.chambre_ID, new.employe_ID, new.reservation_ID);
	return new;
End;
$$;

create trigger location_chambre
before insert on reservation_chambre
for each row
execute procedure new_location();
