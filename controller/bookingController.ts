
import {
    controller,
    httpPost,
    httpGet,
    httpPut
} from "inversify-express-utils";

import { inject } from "inversify";
import { Request, Response } from "express";

import { BookingService } from "../services";
import { TYPES } from "../utils/type";
import { Auth } from "../middleware/auth";

@controller("/booking",Auth)
export class BookingController {

    constructor(
        @inject(TYPES.BookingService)
        private bookingService: BookingService
    ) {}

    @httpPost("/create-slot")
    async createSlot(req: Request, res: Response) {

        try {

            const slot = await this.bookingService.createSlot(req.body);

            return res.status(201).json({
                success: true,
                message: "Slot created successfully",
                data: slot
            });

        } catch (error: any) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }
    }

    @httpGet("/available-slots")
    async getAvailableSlots(req: Request, res: Response) {

        try {

            const slots = await this.bookingService.getAvailableSlots();

            return res.status(200).json({
                success: true,
                message: "Available slots fetched successfully",
                data: slots
            });

        } catch (error: any) {

            return res.status(500).json({
                success: false,
                message: error.message
            });

        }
    }

    @httpPost("/book-slot")
    async bookSlot(req: Request, res: Response) {
        try {
            const userId = (req as any).user._id;
            const { slotId } = req.body;
            if (!slotId) {
                return res.status(400).json({
                    success: false,
                    message: "Slot ID is required"
                });
            }

            const booking = await this.bookingService.bookSlot(
                userId,
                slotId
            );

            return res.status(201).json({
                success: true,
                message: "Slot booked successfully",
                data: booking
            });

        } catch (error: any) {
            console.log(error)
            return res.status(409).json({
                success: false,
                message: error.message
            });

        }
    }

    @httpPut("/cancel/:bookingId")
    async cancelBooking(req: Request, res: Response) {

        try {
            const userId = (req as any).user._id;
            const { bookingId } = req.params;

            const booking = await this.bookingService.cancelBooking(
                userId,
                bookingId
            );

            return res.status(200).json({
                success: true,
                message: "Booking cancelled successfully",
                data: booking
            });

        } catch (error: any) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }
    }

    @httpGet("/my-bookings")
    async getMyBookings(req: Request, res: Response) {

        try {

            const userId = (req as any).user._id;

            const bookings = await this.bookingService.getMyBookings(userId);

            return res.status(200).json({
                success: true,
                message: "My bookings fetched successfully",
                data: bookings
            });

        } catch (error: any) {

            return res.status(500).json({
                success: false,
                message: error.message
            });

        }
    }
}
