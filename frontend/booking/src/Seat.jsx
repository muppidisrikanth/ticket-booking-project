import React from "react";

function Seat({ seat, bookSeat }) {

  return (
    <button
      className={seat.booked ? "seat booked" : "seat"}
      onClick={() => bookSeat(seat.id)}
      disabled={seat.booked}
    >
      Seat {seat.id}
    </button>
  );
}

export default Seat;