import { Schema, model, type Document, type Model } from "mongoose";

export interface IShareRequirement extends Document {
  shareId: string; // SHR-xxxxxxxx
  clientId: Schema.Types.ObjectId; // ref: Client
  whatsappNumber?: string;
  email: string;
  name?: string;
  status: "new" | "shared" | "completed";
  createdAt: Date;
  updatedAt: Date;
}

const shareRequirementSchema = new Schema<IShareRequirement>(
  {
    shareId: { type: String, required: true, unique: true, index: true },
    clientId: { type: Schema.Types.ObjectId, ref: "Client", required: true, index: true },
    whatsappNumber: { type: String, sparse: true },
    email: { type: String, required: true, index: true },
    name: { type: String, sparse: true },
    status: { type: String, enum: ["new", "shared", "completed"], default: "new", index: true },
  },
  { timestamps: true }
);

export const ShareRequirement: Model<IShareRequirement> = model<IShareRequirement>(
  "ShareRequirement",
  shareRequirementSchema
);
