import { Schema, model, type Document, type Model } from "mongoose";

export interface IFeedback extends Document {
  feedbackId: string; // FDB-xxxxxxxx
  clientId: Schema.Types.ObjectId; // ref: Client
  rating: number; // 1-5
  name: string;
  email: string;
  feedback: string;
  status: "new" | "read" | "resolved";
  createdAt: Date;
  updatedAt: Date;
}

const feedbackSchema = new Schema<IFeedback>(
  {
    feedbackId: { type: String, required: true, unique: true, index: true },
    clientId: { type: Schema.Types.ObjectId, ref: "Client", required: true, index: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    name: { type: String, required: true },
    email: { type: String, required: true, index: true },
    feedback: { type: String, required: true },
    status: { type: String, enum: ["new", "read", "resolved"], default: "new", index: true },
  },
  { timestamps: true }
);

export const Feedback: Model<IFeedback> = model<IFeedback>("Feedback", feedbackSchema);
