import mongoose, { Schema,model } from "mongoose";
import { SlotInterface } from "../interface/slotInterface";

const SlotSchema = new Schema<SlotInterface>(
    {
        startTime: {
            type: Date,
            required: true
        },

        endTime: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            enum: ["AVAILABLE", "BOOKED"],
            default: "AVAILABLE"
        }
    },
    {
        timestamps: true
    }
);

export const SlotModel = model<SlotInterface>(
    "Slot",
    SlotSchema
);