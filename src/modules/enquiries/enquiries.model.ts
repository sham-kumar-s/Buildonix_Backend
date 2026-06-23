import { Schema, model, type Document, type Model } from "mongoose";

export interface IEnquiry extends Document {
  enquiryId: string; // ENQ-xxxxxxxx
  clientId: Schema.Types.ObjectId; // ref: Client
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectType: string; // residential, commercial, industrial, other
  message: string;
  status: "new" | "contacted" | "qualified" | "won" | "lost";
  createdAt: Date;
  updatedAt: Date;
}

const enquirySchema = new Schema<IEnquiry>(
  {
    enquiryId: { type: String, required: true, unique: true, index: true },
    clientId: { type: Schema.Types.ObjectId, ref: "Client", required: true, index: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, index: true },
    phone: { type: String, required: true },
    projectType: { type: String, required: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "won", "lost"],
      default: "new",
      index: true,
    },
  },
  { timestamps: true }
);

export const Enquiry: Model<IEnquiry> = model<IEnquiry>("Enquiry", enquirySchema);
