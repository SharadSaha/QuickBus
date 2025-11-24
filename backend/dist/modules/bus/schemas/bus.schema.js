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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusSchema = exports.Bus = exports.SeatSchema = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let SeatSchema = class SeatSchema {
};
exports.SeatSchema = SeatSchema;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], SeatSchema.prototype, "number", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ['lower', 'upper'], default: 'lower' }),
    __metadata("design:type", String)
], SeatSchema.prototype, "deck", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: true }),
    __metadata("design:type", Boolean)
], SeatSchema.prototype, "available", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: 0 }),
    __metadata("design:type", Number)
], SeatSchema.prototype, "fare", void 0);
exports.SeatSchema = SeatSchema = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], SeatSchema);
const SeatSchemaFactory = mongoose_1.SchemaFactory.createForClass(SeatSchema);
let Bus = class Bus {
};
exports.Bus = Bus;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Bus.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, enum: ['AC', 'Non-AC', 'Sleeper', 'Seater'] }),
    __metadata("design:type", String)
], Bus.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], Bus.prototype, "from", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], Bus.prototype, "to", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Bus.prototype, "departureTime", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Bus.prototype, "arrivalTime", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Bus.prototype, "duration", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], Bus.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: 4.2 }),
    __metadata("design:type", Number)
], Bus.prototype, "rating", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [SeatSchemaFactory], default: [] }),
    __metadata("design:type", Array)
], Bus.prototype, "lowerDeck", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [SeatSchemaFactory], default: [] }),
    __metadata("design:type", Array)
], Bus.prototype, "upperDeck", void 0);
exports.Bus = Bus = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Bus);
exports.BusSchema = mongoose_1.SchemaFactory.createForClass(Bus);
//# sourceMappingURL=bus.schema.js.map