// server.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // Load environment variables

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ MongoDB Atlas connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Schema & Model
const bookingSchema = new mongoose.Schema({
  eventTitle: String,
  userEmail: String,
  date: { type: Date, default: Date.now },
});

const Booking = mongoose.model("Booking", bookingSchema);

// ✅ Route: Add a booking
app.post("/api/book", async (req, res) => {
  try {
    const { eventTitle, userEmail } = req.body;
    const newBooking = new Booking({ eventTitle, userEmail });
    await newBooking.save();
    res.json({ message: "✅ Booking stored successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "❌ Booking failed!" });
  }
});

// ✅ Route: Get all bookings (optionally filter by userEmail)
app.get("/api/bookings", async (req, res) => {
  try {
    const { userEmail } = req.query;
    const filter = userEmail ? { userEmail } : {};
    const bookings = await Booking.find(filter);
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "❌ Error fetching bookings" });
  }
});

// ✅ Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
