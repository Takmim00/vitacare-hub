import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    department: { type: String, required: true },
    doctorId: { type: String, default: "" },
    doctorName: { type: String, default: "" },
    reason: { type: String, required: true },
    isNewPatient: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["pending", "completed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Appointment =
  mongoose.models?.Appointment ||
  mongoose.model("Appointment", appointmentSchema);

export default Appointment;
