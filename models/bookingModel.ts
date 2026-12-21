import mongoose, { Schema, model } from "mongoose";
import { BookingInterface } from "../interface/bookingInterface";

const BookingSchema = new Schema<BookingInterface>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        slotId: {
            type: Schema.Types.ObjectId,
            ref: "Slot",
            required: true
        },

        status: {
            type: String,
            enum: ["CONFIRMED", "CANCELLED"],
            default: "CONFIRMED"
        }
    },
    {
        timestamps: true
    }
);

BookingSchema.index(
    { slotId: 1 },
    {
        unique: true,
        partialFilterExpression: {
            status: "CONFIRMED"
        }
    }
);

export const BookingModel = model<BookingInterface>(
    "Booking",
    BookingSchema
);