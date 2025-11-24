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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusController = void 0;
const common_1 = require("@nestjs/common");
const bus_service_1 = require("./bus.service");
const search_bus_dto_1 = require("../../common/dto/search-bus.dto");
const objectid_pipe_1 = require("../../common/pipes/objectid.pipe");
let BusController = class BusController {
    constructor(busService) {
        this.busService = busService;
    }
    async list(query) {
        const data = await this.busService.findAll(query);
        return { data };
    }
    async detail(id) {
        const data = await this.busService.findOne(id);
        return { data };
    }
    async seatLayout(id) {
        const data = await this.busService.getSeatLayout(id);
        return { data };
    }
};
exports.BusController = BusController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true })),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [search_bus_dto_1.SearchBusDto]),
    __metadata("design:returntype", Promise)
], BusController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', objectid_pipe_1.ParseObjectIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BusController.prototype, "detail", null);
__decorate([
    (0, common_1.Get)(':id/seat-layout'),
    __param(0, (0, common_1.Param)('id', objectid_pipe_1.ParseObjectIdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BusController.prototype, "seatLayout", null);
exports.BusController = BusController = __decorate([
    (0, common_1.Controller)('buses'),
    __metadata("design:paramtypes", [bus_service_1.BusService])
], BusController);
//# sourceMappingURL=bus.controller.js.map