import mongoose from "mongoose";

const bloodDonationSchema = new mongoose.Schema(
  {
    bloodPostId: { type: String, required: true },
    donarName: { type: String, required: true },
    donarEmail: { type: String, required: true },
    donarContact: { type: String, required: true },
  },
  { timestamps: true }
);

const BloodDonation =
  mongoose.models?.BloodDonation ||
  mongoose.model("BloodDonation", bloodDonationSchema);

export default BloodDonation;
