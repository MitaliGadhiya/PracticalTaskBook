import { injectable } from "inversify";
import { Types } from "mongoose";

import { BookingModel, SlotModel } from "../models";

@injectable()
export class BookingService {

    async createSlot(body: any): Promise<any> {
        const { startTime, endTime } = body;

        const newSlot = new SlotModel({
            startTime,
            endTime,
            status: "AVAILABLE"
        });

        await newSlot.save();

        return newSlot;
    }

    async getAvailableSlots(): Promise<any> {
        const slots = await SlotModel.find({
            status: "AVAILABLE"
        });

        return slots;
    }

    async bookSlot(userId: string, slotId: string): Promise<any> {
        const slot = await SlotModel.findOneAndUpdate(
            {
                _id: slotId,
                status: "AVAILABLE"
            },
            {
                $set: {
                    status: "BOOKED"
                }
            },
            {
                new: true
            }
        );

        if (!slot) {
            throw new Error("Slot already booked or unavailable");
        }

        try {
            const booking = await BookingModel.create({
                userId: new Types.ObjectId(userId),
                slotId: slot._id,
                status: "CONFIRMED"
            });

            return booking;
        } catch (error: any) {
            await SlotModel.findByIdAndUpdate(slotId, {
                $set: { status: "AVAILABLE" }
            });
            throw new Error(error.message);
        }
    }

    async cancelBooking(
        userId: string,
        bookingId: string
    ): Promise<any> {
        const cancelledBooking = await BookingModel.findOneAndUpdate(
            {
                _id: bookingId,
                userId: userId,
                status: "CONFIRMED"
            },
            {
                $set: {
                    status: "CANCELLED"
                }
            },
            {
                new: true
            }
        );

        if (!cancelledBooking) {
            throw new Error("Booking not found");
        }

        try {
            await SlotModel.findOneAndUpdate(
                {
                    _id: cancelledBooking.slotId,
                    status: "BOOKED"
                },
                {
                    $set: {
                        status: "AVAILABLE"
                    }
                }
            );

            return cancelledBooking;
        } catch (error: any) {
            await BookingModel.findByIdAndUpdate(bookingId, {
                $set: { status: "CONFIRMED" }
            });
            throw new Error(error.message);
        }
    }

    async getMyBookings(userId: string): Promise<any> {
        const bookings = await BookingModel.find({
            userId: userId
        }).populate("slotId");

        return bookings;
    }
}
