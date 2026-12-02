import mongoose from "mongoose";

const bloodSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: [true, "Patient name is required"],
    },
    bloodType: {
      type: String,
      required: [true, "Blood type is required"],
    },
    unitsNeeded: {
      type: Number,
      required: [true, "Units needed is required"],
      default: 1,
    },
    urgencyLevel: {
      type: String,
      required: [true, "Urgency level is required"],
    },
    hospital: {
      type: String,
      required: [true, "Hospital name is required"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
    },
    contactName: {
      type: String,
      required: [true, "Contact name is required"],
    },
    contactPhone: {
      type: String,
      required: [true, "Contact phone is required"],
    },
    contactEmail: {
      type: String,
      required: [true, "Contact email is required"],
    },
    additionalInfo: {
      type: String,
      default: "",
    },
    consent: {
      type: Boolean,
      required: [true, "Consent is required"],
      default: false,
    },
    postedAt: {
      type: Number,
      required: [true, "PostedAt info is required"],
      default: () => Date.now(),
    },
    isDonate: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Blood = mongoose.models.Blood || mongoose.model("Blood", bloodSchema);
export default Blood;
