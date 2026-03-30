import { useEffect, useState } from "react";
import API from "../api";

export default function AdminPage() {
  const [venues, setVenues] = useState([]);
  const [venueName, setVenueName] = useState("");
  const [venueLocation, setVenueLocation] = useState("");

  const loadVenues = async () => {
    const res = await API.get("/Venue");
    setVenues(res.data);
  };

  useEffect(() => {
    loadVenues();
  }, []);

  const addVenue = async () => {
    await API.post("/Venue", {
      name: venueName,
      location: venueLocation
    });
    loadVenues();
  };

  const deleteVenue = async (id) => {
    await API.delete(`/Venue/${id}`);
    loadVenues();
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <button onClick={logout}>Logout</button>

      <div className="admin-container">
        <div className="card">
          <h3>Add Venue</h3>
          <input placeholder="Name" onChange={e => setVenueName(e.target.value)} />
          <input placeholder="Location" onChange={e => setVenueLocation(e.target.value)} />
          <button onClick={addVenue}>Add</button>
        </div>

        <div className="card">
          <h3>Venues</h3>
          {venues.map(v => (
            <div key={v.id}>
              <p>{v.name} - {v.location}</p>
              <button onClick={() => deleteVenue(v.id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}