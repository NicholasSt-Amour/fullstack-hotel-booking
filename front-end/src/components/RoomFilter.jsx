import React, { useState } from "react";
import '../style/RoomFilter.css';
import RoomCard from "./Roomcard";

const RoomFilter = () => {
  const initialFilters = {
    startDate: "",
    endDate: "",
    capacity: "",
    area: "",
    hotelChain: "",
    hotelCategory: "",
    totalRooms: "",
    priceMin: "",
    priceMax: "",
    viewType: "",
    amenities: {
      tv: false,
      airConditioning: false,
      refrigerator: false,
    },
    extendable: false,
    issues: "okay",
  };

  const [filters, setFilters] = useState(initialFilters);
  const [availableRooms, setAvailableRooms] = useState([]);

  // Handle changes in filter values
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
  
    if (
      (name === "capacity" || name === "area" || name === "totalRooms" || name === "priceMin" || name === "priceMax") &&
      parseInt(value) < 0
    ) {
      return;
    }
  
    if (type === "checkbox") {
      if (name === "extendable") {
        setFilters((prev) => ({
          ...prev,
          [name]: checked, // Update the extendable field directly
        }));
      } else {
        setFilters((prev) => ({
          ...prev,
          amenities: {
            ...prev.amenities,
            [name]: checked, // Update amenities object for checkboxes like tv, airConditioning, etc.
          },
        }));
      }
    } else {
      setFilters((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };
  

  // Apply filters
  const applyFilters = async () => {
    console.log("Filters sent to backend:", filters); 
    const response = await fetch("http://localhost:8080/rooms", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(filters),
    });
    const data = await response.json();
    setAvailableRooms(data.rooms);
  };

  // Reset filters
  const resetFilters = () => {
    setFilters(initialFilters);
  };

  return (
    <div className="filter-form">
      <h2>Filter Rooms</h2>
      <form>
        {/* Form fields for filters */}
        <label>
          Start Date:
          <input type="date" name="startDate" value={filters.startDate} onChange={handleChange} />
        </label>
        <label>
          End Date:
          <input type="date" name="endDate" value={filters.endDate} onChange={handleChange} />
        </label>
        <label>
          Capacity:
          <input type="number" name="capacity" value={filters.capacity} onChange={handleChange} min="0" />
        </label>
        <label>
          Area (m²):
          <input type="number" name="area" value={filters.area} onChange={handleChange} min="0" />
        </label>
        <label>
          Hotel Chain:
          <select name="hotelChain" value={filters.hotelChain} onChange={handleChange}>
            <option value="">All</option>
            <option value="1">Marriott</option>
            <option value="2">Hilton</option>
            <option value="3">Hyatt</option>
            <option value="4">Accor</option>
          </select>
        </label>
        <label>
          Hotel Category:
          <select name="hotelCategory" value={filters.hotelCategory} onChange={handleChange}>
            <option value="">All</option>
            <option value="1">1 Star</option>
            <option value="2">2 Stars</option>
            <option value="3">3 Stars</option>
            <option value="4">4 Stars</option>
            <option value="5">5 Stars</option>
          </select>
        </label>
        <label>
          Total Rooms:
          <input type="number" name="totalRooms" value={filters.totalRooms} onChange={handleChange} min="0" />
        </label>
        <label>
          Price Range:
          <input type="number" name="priceMin" value={filters.priceMin} onChange={handleChange} placeholder="Min Price" min="0" />
          <input type="number" name="priceMax" value={filters.priceMax} onChange={handleChange} placeholder="Max Price" min="0" />
        </label>
        <label>
          Room View:
          <select name="viewType" value={filters.viewType} onChange={handleChange}>
            <option value="">Tout</option>
            <option value="Vue sur la mer">Vue sur la mer</option>
            <option value="Vue sur la ville">Vue sur la ville</option>
            <option value="Vue de montagne">Vue de montagne</option>
          </select>
        </label>

        {/* Amenities checkboxes */}
        <fieldset>
          <legend>Amenities:</legend>
          <label>
            TV
            <input type="checkbox" name="tv" checked={filters.amenities.tv} onChange={handleChange} />
          </label>
          <label>
            Air Conditioning
            <input type="checkbox" name="airConditioning" checked={filters.amenities.airConditioning} onChange={handleChange} />
          </label>
          <label>
            Refrigerator
            <input type="checkbox" name="refrigerator" checked={filters.amenities.refrigerator} onChange={handleChange} />
          </label>
        </fieldset>

        <label>
          Can be extended (extra bed): 
          <input type="checkbox" name="extendable" checked={filters.extendable} onChange={handleChange} />
        </label>

        {/* Issues radio buttons */}
        <fieldset>
          <legend>No Room Issues/Damages:</legend>
          <label>
            Yes
            <input type="radio" name="issues" value="okay" checked={filters.issues === "okay"} onChange={handleChange} />
          </label>
          <label>
            No
            <input type="radio" name="issues" value="notOkay" checked={filters.issues === "notOkay"} onChange={handleChange} />
          </label>
        </fieldset>

        <button type="button" className="filter-button" onClick={applyFilters}>
          Apply Filters
        </button>

        <button type="button" className="reset-button" onClick={resetFilters}>
          Reset Filters
        </button>
      </form>
      <div className="RoomListing">
      <h3>Available Rooms</h3>
      <div className="RoomListing-grid">
        {availableRooms.length ? (
          availableRooms.map((room) => (
            <RoomCard
              key={room.chambre_id}
              hotel={room.hotel_nom}
              id={room.chambre_id}
              prix={room.prix}
              vue={room.type_vue}
              superficie={room.superficie}
              capacite={room.capacite}
              probleme_nom={room.probleme_nom ? room.probleme_nom : "Aucun problème"}
              probleme_description={room.probleme_description}
            />
          ))
        ) : (
          <p>No rooms found</p>
        )}
      </div>
      </div>
    </div>
  );
};

export default RoomFilter;
