import React, { useState, useEffect } from "react";
import '../style/RoomFilter.css'; 

// Define a functional component for the filter form
const RoomFilter = () => {
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    capacity: "",
    area: "",
    hotelChain: "",
    hotelCategory: "",
    totalRooms: "",
    priceMin: "",
    priceMax: "",
    viewType: "", // Added: Type of view
    amenities: {
      tv: false,
      airConditioning: false,
      refrigerator: false,
      // Add other amenities here
    },
    extendable: false, // Added: Whether the room can be extended
    issues: "okay", // Default to "okay" for issues tolerance
  });

  const [availableRooms, setAvailableRooms] = useState([]);

  // Handle change in filter values
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Prevent negative values for capacity, area, total rooms, priceMin, priceMax
    if (
      (name === "capacity" || name === "area" || name === "totalRooms" || name === "priceMin" || name === "priceMax") &&
      parseInt(value) < 0
    ) {
      return; // Ignore the change if the value is negative
    }

    // Handle changes for amenities checkboxes
    if (type === "checkbox") {
      setFilters((prev) => ({
        ...prev,
        amenities: {
          ...prev.amenities,
          [name]: checked,
        },
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Apply filters function to trigger the update
  const applyFilters = async () => {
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

  return (
    <div className="filter-form">
      <h2>Filter Rooms</h2>
      <form>
        <label>
          Start Date:
          <input
            type="date"
            name="startDate"
            value={filters.startDate}
            onChange={handleChange}
          />
        </label>

        <label>
          End Date:
          <input
            type="date"
            name="endDate"
            value={filters.endDate}
            onChange={handleChange}
          />
        </label>

        <label>
          Capacity:
          <input
            type="number"
            name="capacity"
            value={filters.capacity}
            onChange={handleChange}
            min="0" // Ensure no negative values
          />
        </label>

        <label>
          Area (m²):
          <input
            type="number"
            name="area"
            value={filters.area}
            onChange={handleChange}
            min="0" // Ensure no negative values
          />
        </label>

        <label>
          Hotel Chain:
          <select
            name="hotelChain"
            value={filters.hotelChain}
            onChange={handleChange}
          >
            <option value="">All</option>
            <option value="1">Marriott</option>
            <option value="2">Hilton</option>
            <option value="3">Hyatt</option>
            <option value="4">Accor</option>
          </select>
        </label>

        <label>
          Hotel Category:
          <select
            name="hotelCategory"
            value={filters.hotelCategory}
            onChange={handleChange}
          >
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
          <input
            type="number"
            name="totalRooms"
            value={filters.totalRooms}
            onChange={handleChange}
            min="0" // Ensure no negative values
          />
        </label>

        <label>
          Price Range:
          <input
            type="number"
            name="priceMin"
            value={filters.priceMin}
            onChange={handleChange}
            placeholder="Min Price"
            min="0" // Ensure no negative values
          />
          <input
            type="number"
            name="priceMax"
            value={filters.priceMax}
            onChange={handleChange}
            placeholder="Max Price"
            min="0" // Ensure no negative values
          />
        </label>

        <label>
          Room View:
          <select
            name="viewType"
            value={filters.viewType}
            onChange={handleChange}
          >
            <option value="">All Views</option>
            <option value="sea">Sea View</option>
            <option value="city">City View</option>
            <option value="garden">Garden View</option>
            {/* Add more view types as necessary */}
          </select>
        </label>

        <fieldset>
          <legend>Amenities:</legend>
          <label>
            TV
            <input
              type="checkbox"
              name="tv"
              checked={filters.amenities.tv}
              onChange={handleChange}
            />
          </label>
          <label>
            Air Conditioning
            <input
              type="checkbox"
              name="airConditioning"
              checked={filters.amenities.airConditioning}
              onChange={handleChange}
            />
          </label>
          <label>
            Refrigerator
            <input
              type="checkbox"
              name="refrigerator"
              checked={filters.amenities.refrigerator}
              onChange={handleChange}
            />
          </label>
          {/* Add other amenities checkboxes */}
        </fieldset>

        <label>
          Can be extended (extra bed):
          <input
            type="checkbox"
            name="extendable"
            checked={filters.extendable}
            onChange={handleChange}
          />
        </label>

        <fieldset>
          <legend>Room Issues/Damages:</legend>
          <label>
            Okay
            <input
              type="radio"
              name="issues"
              value="okay"
              checked={filters.issues === "okay"}
              onChange={handleChange}
            />
          </label>
          <label>
            Not Okay
            <input
              type="radio"
              name="issues"
              value="notOkay"
              checked={filters.issues === "notOkay"}
              onChange={handleChange}
            />
          </label>
        </fieldset>

        {/* Apply Filters Button */}
        <button
          type="button"
          className="filter-button"
          onClick={applyFilters}
        >
          Apply Filters
        </button>
      </form>

      <h3>Available Rooms</h3>
      <ul>
        {availableRooms.length ? (
          availableRooms.map((room) => (
            <li key={room.chambre_ID}>
              {room.nom} - ${room.prix}
            </li>
          ))
        ) : (
          <p>No rooms found</p>
        )}
      </ul>
    </div>


    
  );
};

export default RoomFilter;
