"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bus_service_1 = require("../bus/bus.service");
const booking_schema_1 = require("./schemas/booking.schema");
let BookingService = class BookingService {
    constructor(bookingModel, busService) {
        this.bookingModel = bookingModel;
        this.busService = busService;
    }
    async create(payload) {
        const busDoc = await this.busService.reserveSeats(payload.busId, payload.seats);
        const allSeats = [...(busDoc.lowerDeck || []), ...(busDoc.upperDeck || [])];
        const baseAmount = payload.seats.reduce((sum, seatNo) => {
            const seat = allSeats.find((s) => s.number === seatNo);
            return sum + ((seat === null || seat === void 0 ? void 0 : seat.fare) || busDoc.price);
        }, 0);
        const discount = await this.calculateDiscount(payload.couponCode, payload.userEmail, baseAmount, busDoc.type, payload.travelDate);
        const finalAmount = Math.max(baseAmount - discount, 0);
        const booking = await this.bookingModel.create(Object.assign(Object.assign({}, payload), { couponCode: payload.couponCode, discount, amount: finalAmount, busId: new mongoose_2.Types.ObjectId(payload.busId) }));
        const bus = await this.busService.findOne(payload.busId);
        return {
            bookingId: booking.id,
            status: booking.status,
            seats: booking.seats,
            amount: booking.amount,
            userInfo: booking.userInfo,
            createdAt: booking.createdAt,
            userEmail: booking.userEmail,
            couponCode: booking.couponCode,
            discount: booking.discount,
            travelDate: booking.travelDate,
            bus
        };
    }
    async listByUserEmail(userEmail) {
        const filter = userEmail ? { userEmail } : {};
        const bookings = await this.bookingModel
            .find(filter)
            .populate('busId')
            .sort({ createdAt: -1 })
            .lean();
        return bookings.map((b) => {
            var _a;
            return (Object.assign(Object.assign({}, b), { bookingId: (_a = b._id) === null || _a === void 0 ? void 0 : _a.toString(), bus: b.busId }));
        });
    }
    async calculateDiscount(couponCode, userEmail, baseAmount, busType, travelDate) {
        if (!couponCode)
            return 0;
        const code = couponCode.toUpperCase();
        const travel = travelDate ? new Date(travelDate) : null;
        const isWeekend = travel ? [0, 6].includes(travel.getDay()) : false;
        const daysAway = travel && !Number.isNaN(travel.getTime())
            ? Math.ceil((travel.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
            : 0;
        if (code === 'WELCOME50') {
            const used = await this.bookingModel.exists({ userEmail, couponCode: 'WELCOME50' });
            if (used) {
                throw new common_1.BadRequestException('WELCOME50 already used');
            }
            return Math.min(50, baseAmount);
        }
        if (code === 'SAVER10') {
            if (['AC', 'Sleeper'].includes(busType)) {
                return Math.min(baseAmount * 0.1, 150);
            }
            throw new common_1.BadRequestException('SAVER10 valid only on AC/Sleeper buses');
        }
        if (code === 'WEEKEND15') {
            if (!isWeekend)
                throw new common_1.BadRequestException('WEEKEND15 valid for weekend travel only');
            return Math.min(baseAmount * 0.15, 200);
        }
        if (code === 'EARLYBIRD') {
            if (daysAway < 7)
                throw new common_1.BadRequestException('EARLYBIRD requires 7+ days advance booking');
            return Math.min(100, baseAmount);
        }
        throw new common_1.BadRequestException('Invalid coupon code');
    }
};
exports.BookingService = BookingService;
exports.BookingService = BookingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(booking_schema_1.Booking.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, bus_service_1.BusService])
], BookingService);
//# sourceMappingURL=booking.service.js.map