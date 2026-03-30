import { useEffect, useState } from "react";
import API from "../api";

export default function VendorPage() {
  const [events, setEvents] = useState([]);
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [venueId, setVenueId] = useState("");

  const loadEvents = async () => {
    const res = await API.get("/Event");
    console.log("Events API:", res.data);

    
    setEvents(res.data.data || []);
  };


  useEffect(() => {
    loadEvents();
  }, []);

  const createEvent = async () => {
    const formattedDate = eventDate.replace(" ", "T") + ":00";

    await API.post("/Event", {
      name: eventName,
      eventDateTime: formattedDate,
      venueId: Number(venueId)
    });

    loadEvents();
  };

  const deleteEvent = async (id) => {
    await API.delete(`/Event/${id}`);
    loadEvents();
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="container">
      <h1>Vendor Dashboard</h1>
      <button onClick={logout}>Logout</button>

      <div className="card">
        <h3>Create Event</h3>
        <input placeholder="Name" onChange={e => setEventName(e.target.value)} />
        <input placeholder="YYYY-MM-DD HH:mm" onChange={e => setEventDate(e.target.value)} />
        <input placeholder="Venue ID" onChange={e => setVenueId(e.target.value)} />
        <button onClick={createEvent}>Create</button>
      </div>

      <h3>Events</h3>
      {Array.isArray(events) && events.map(e=>(
        <div key={e.id} className="card">
          <p><strong>{e.name}</strong></p>
          <p>{new Date(e.date.replace(" ", "T")).toLocaleString()}</p>
          <button onClick={() => deleteEvent(e.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}