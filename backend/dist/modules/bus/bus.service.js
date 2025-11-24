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
exports.BusService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bus_schema_1 = require("./schemas/bus.schema");
let BusService = class BusService {
    constructor(busModel) {
        this.busModel = busModel;
    }
    async findAll(query) {
        const buses = await this.busModel
            .find({ from: query.from, to: query.to })
            .sort({ departureTime: 1 })
            .lean();
        return buses.map((bus) => {
            var _a, _b;
            return (Object.assign(Object.assign({}, bus), { seatAvailability: (((_a = bus.lowerDeck) === null || _a === void 0 ? void 0 : _a.filter((s) => s.available).length) || 0) + (((_b = bus.upperDeck) === null || _b === void 0 ? void 0 : _b.filter((s) => s.available).length) || 0) }));
        });
    }
    async findOne(id) {
        const bus = await this.busModel.findById(id).lean();
        if (!bus) {
            throw new common_1.NotFoundException('Bus not found');
        }
        return bus;
    }
    async getSeatLayout(id) {
        const bus = await this.findOne(id);
        return { lowerDeck: bus.lowerDeck, upperDeck: bus.upperDeck };
    }
    async reserveSeats(busId, seats) {
        const bus = await this.busModel.findById(busId);
        if (!bus)
            throw new common_1.NotFoundException('Bus not found');
        const allSeats = [...bus.lowerDeck, ...bus.upperDeck];
        const invalid = seats.filter((seat) => !allSeats.find((s) => s.number === seat));
        if (invalid.length) {
            throw new common_1.BadRequestException(`Invalid seats: ${invalid.join(',')}`);
        }
        const unavailable = seats.filter((seat) => {
            const seatDoc = allSeats.find((s) => s.number === seat);
            return seatDoc && !seatDoc.available;
        });
        if (unavailable.length) {
            throw new common_1.BadRequestException(`Seats already booked: ${unavailable.join(',')}`);
        }
        bus.lowerDeck = bus.lowerDeck.map((s) => seats.includes(s.number) ? Object.assign(Object.assign({}, s), { available: false }) : s);
        bus.upperDeck = bus.upperDeck.map((s) => seats.includes(s.number) ? Object.assign(Object.assign({}, s), { available: false }) : s);
        await bus.save();
        return bus;
    }
};
exports.BusService = BusService;
exports.BusService = BusService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(bus_schema_1.Bus.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], BusService);
//# sourceMappingURL=bus.service.js.map