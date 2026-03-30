import { useEffect, useState } from "react";
import API from "../api";

export default function CustomerPage() {
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);

  const loadEvents = async () => {
    const res = await API.get("/Event");
    console.log("Events API:", res.data);

    setEvents(res.data.data || []);
  };

  const loadBookings = async () => {
    const res = await API.get("/Booking");
    console.log("Bookings API:", res.data);

    setBookings(Array.isArray(res.data) ? res.data : []);
  };

  useEffect(() => {
    loadEvents();
    loadBookings();
  }, []);

  const book = async (id) => {
    await API.post("/Booking", { eventId: id });
    loadBookings();
  };

  const deleteBooking = async (id) => {
    await API.delete(`/Booking/${id}`);
    loadBookings();
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="container">
      <h1>Customer Dashboard</h1>
      <button onClick={logout}>Logout</button>

      <h3>Events</h3>
      {Array.isArray(events) && events.map(e =>(
        <div key={e.id} className="card">
          <p><strong>{e.name}</strong></p>
          <p>{new Date(e.date.replace(" ", "T")).toLocaleString()}</p>
          <button onClick={() => book(e.id)}>Book</button>
        </div>
      ))}

      <h3>Your Bookings</h3>
      {bookings.map(b => {
        const event = events.find(e => e.id === b.eventId);
        return (
          <div key={b.id} className="card">
            <p><strong>{event?.name}</strong></p>
            <p>{event ? new Date(event.date).toLocaleString() : ""}</p>
            <button onClick={() => deleteBooking(b.id)}>Cancel</button>
          </div>
        );
      })}
    </div>
  );
}