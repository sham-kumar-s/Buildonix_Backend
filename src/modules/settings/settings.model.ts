import { Schema, model, type Document } from "mongoose";

export interface ISettings extends Document {
  key: string;
  value: unknown;
}

const schema = new Schema<ISettings>({
  key: { type: String, required: true, unique: true, index: true },
  value: Schema.Types.Mixed,
}, { timestamps: true });

export const Settings = model<ISettings>("Settings", schema);