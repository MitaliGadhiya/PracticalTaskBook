import { Document, Types } from "mongoose";

export interface BookingInterface extends Document {
    userId: Types.ObjectId;
    slotId: Types.ObjectId;
    status: "CONFIRMED" | "CANCELLED";
    createdAt: Date;
    updatedAt: Date;
}