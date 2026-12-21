import { Document, Types } from "mongoose";

export interface SlotInterface extends Document {
    startTime: Date;
    endTime: Date;
    status: "AVAILABLE" | "BOOKED";
    createdAt: Date;
    updatedAt: Date;
}