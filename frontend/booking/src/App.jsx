import React, { useEffect, useState } from "react";
import axios from "axios";
import Seat from "./Seat";
import "./App.css";

function App() {

  const [seats, setSeats] = useState([]);

  useEffect(() => {
    fetchSeats();
  }, []);

  const fetchSeats = async () => {
    const res = await axios.get("http://localhost:5000/seats");
    setSeats(res.data);
  };

  const bookSeat = async (id) => {
    await axios.post(`http://localhost:5000/book/${id}`);
    fetchSeats();
  };

  return (
    <div className="container">
      <h2>Ticket Seat Booking</h2>

      <div className="seat-grid">
        {seats.map(seat => (
          <Seat key={seat.id} seat={seat} bookSeat={bookSeat}/>
        ))}
      </div>

    </div>
  );
}

export default App;