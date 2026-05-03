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
exports.InquiriesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const inquiries_service_1 = require("./inquiries.service");
const inquiry_dto_1 = require("./dto/inquiry.dto");
let InquiriesController = class InquiriesController {
    constructor(inquiriesService) {
        this.inquiriesService = inquiriesService;
    }
    create(dto) {
        return this.inquiriesService.create(dto);
    }
    findAll(page, limit) {
        return this.inquiriesService.findAll(page, limit);
    }
    findGrouped() {
        return this.inquiriesService.findGroupedByDate();
    }
    findToday() {
        return this.inquiriesService.findToday();
    }
    countUnresolved() {
        return this.inquiriesService.countUnresolved();
    }
    findByDate(date) {
        return this.inquiriesService.findByDate(date);
    }
    findOne(id) {
        return this.inquiriesService.findOne(id);
    }
    update(id, dto) {
        return this.inquiriesService.update(id, dto);
    }
    remove(id) {
        return this.inquiriesService.remove(id);
    }
};
exports.InquiriesController = InquiriesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Yangi murojat qo'shish" }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [inquiry_dto_1.CreateInquiryDto]),
    __metadata("design:returntype", void 0)
], InquiriesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Barcha murojatlarni olish (pagination)' }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: Number }),
    __param(0, (0, common_1.Query)('page', new common_1.DefaultValuePipe(1), common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('limit', new common_1.DefaultValuePipe(10), common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], InquiriesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('grouped'),
    (0, swagger_1.ApiOperation)({ summary: "Murojatlarni sana bo'yicha guruhlash" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], InquiriesController.prototype, "findGrouped", null);
__decorate([
    (0, common_1.Get)('today'),
    (0, swagger_1.ApiOperation)({ summary: 'Bugungi murojatlar' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], InquiriesController.prototype, "findToday", null);
__decorate([
    (0, common_1.Get)('unresolved-count'),
    (0, swagger_1.ApiOperation)({ summary: "Hal qilinmagan murojatlar soni" }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], InquiriesController.prototype, "countUnresolved", null);
__decorate([
    (0, common_1.Get)('by-date'),
    (0, swagger_1.ApiOperation)({ summary: "Sana bo'yicha murojatlar" }),
    (0, swagger_1.ApiQuery)({ name: 'date', required: true, type: String, example: '2022-03-26' }),
    __param(0, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], InquiriesController.prototype, "findByDate", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: "Murojatni ID bo'yicha olish" }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], InquiriesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Murojatni yangilash' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, inquiry_dto_1.UpdateInquiryDto]),
    __metadata("design:returntype", void 0)
], InquiriesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: "Murojatni o'chirish" }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], InquiriesController.prototype, "remove", null);
exports.InquiriesController = InquiriesController = __decorate([
    (0, swagger_1.ApiTags)('Murojatlar'),
    (0, common_1.Controller)('inquiries'),
    __metadata("design:paramtypes", [inquiries_service_1.InquiriesService])
], InquiriesController);
//# sourceMappingURL=inquiries.controller.js.map