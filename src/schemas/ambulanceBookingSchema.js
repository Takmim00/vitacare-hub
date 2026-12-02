import mongoose from "mongoose";

const ambulanceBookingSchema = new mongoose.Schema(
  {
    ambulanceId: { type: String, required: true },
    ambulanceName: { type: String, required: true },
    location: { type: String, default: "" },
    rentPrice: { type: String, default: "" },
    patientName: { type: String, required: true },
    phone: { type: String, required: true },
    pickupAddress: { type: String, required: true },
    userEmail: { type: String, default: "" },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["confirmed", "completed", "cancelled"],
      default: "confirmed",
    },
  },
  { timestamps: true }
);

const AmbulanceBooking =
  mongoose.models?.AmbulanceBooking ||
  mongoose.model("AmbulanceBooking", ambulanceBookingSchema);

export default AmbulanceBooking;
