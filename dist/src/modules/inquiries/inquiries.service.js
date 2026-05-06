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
exports.InquiriesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const inquiry_entity_1 = require("./entities/inquiry.entity");
let InquiriesService = class InquiriesService {
    constructor(inquiryRepository) {
        this.inquiryRepository = inquiryRepository;
    }
    async create(dto) {
        const inquiry = this.inquiryRepository.create(dto);
        return this.inquiryRepository.save(inquiry);
    }
    async findAll(page = 1, limit = 10) {
        const [data, total] = await this.inquiryRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            order: { createdAt: 'DESC' },
        });
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    async findByDate(date) {
        const inquiries = await this.inquiryRepository.find({
            where: { date: new Date(date) },
            order: { createdAt: 'ASC' },
        });
        return inquiries;
    }
    async findToday() {
        const today = new Date().toISOString().split('T')[0];
        return this.findByDate(today);
    }
    async findGroupedByDate() {
        const inquiries = await this.inquiryRepository.find({
            order: { date: 'DESC', createdAt: 'DESC' },
        });
        const grouped = {};
        inquiries.forEach((inquiry) => {
            const dateKey = new Date(inquiry.date).toISOString().split('T')[0];
            if (!grouped[dateKey])
                grouped[dateKey] = [];
            grouped[dateKey].push(inquiry);
        });
        return Object.entries(grouped).map(([date, items]) => ({ date, items }));
    }
    async findOne(id) {
        const inquiry = await this.inquiryRepository.findOne({ where: { id } });
        if (!inquiry)
            throw new common_1.NotFoundException(`Murojat #${id} topilmadi`);
        return inquiry;
    }
    async update(id, dto) {
        const inquiry = await this.findOne(id);
        Object.assign(inquiry, dto);
        return this.inquiryRepository.save(inquiry);
    }
    async remove(id) {
        const inquiry = await this.findOne(id);
        await this.inquiryRepository.remove(inquiry);
        return { message: 'Murojat o\'chirildi' };
    }
    async countUnresolved() {
        return this.inquiryRepository.count({ where: { isResolved: false } });
    }
};
exports.InquiriesService = InquiriesService;
exports.InquiriesService = InquiriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(inquiry_entity_1.Inquiry)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], InquiriesService);
//# sourceMappingURL=inquiries.service.js.map