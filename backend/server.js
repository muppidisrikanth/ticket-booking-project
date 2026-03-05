const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let seats = [
  { id: 1, booked: false },
  { id: 2, booked: false },
  { id: 3, booked: false },
  { id: 4, booked: false },
  { id: 5, booked: false },
  { id: 6, booked: false },
  { id: 7, booked: false },
  { id: 8, booked: false },
  { id: 9, booked: false },
  { id: 10, booked: false }
];


// u can get all data of seatsby this api
app.get("/seats", (req, res) => {
  res.json(seats);
});


// bookin api id is passed in url and then we update the seat status to booked
app.post("/book/:id", (req, res) => {
  const seatId = parseInt(req.params.id);

  seats = seats.map(seat =>
    seat.id === seatId ? { ...seat, booked: true } : seat
  );

  res.json({ message: "Seat booked successfully" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});