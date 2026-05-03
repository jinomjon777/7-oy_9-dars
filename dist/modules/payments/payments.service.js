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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payment_entity_1 = require("./entities/payment.entity");
let PaymentsService = class PaymentsService {
    constructor(paymentRepository) {
        this.paymentRepository = paymentRepository;
    }
    async create(dto) {
        const payment = this.paymentRepository.create({
            ...dto,
            isPaid: true,
        });
        return this.paymentRepository.save(payment);
    }
    async findAll(page = 1, limit = 10, search) {
        let query = this.paymentRepository
            .createQueryBuilder('payment')
            .leftJoinAndSelect('payment.student', 'student')
            .leftJoinAndSelect('payment.group', 'group')
            .leftJoinAndSelect('payment.teacher', 'teacher')
            .orderBy('payment.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (search) {
            query = query.where('student.fullName ILIKE :search', { search: `%${search}%` });
        }
        const [data, total] = await query.getManyAndCount();
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    async findOne(id) {
        const payment = await this.paymentRepository.findOne({
            where: { id },
            relations: ['student', 'group', 'teacher'],
        });
        if (!payment)
            throw new common_1.NotFoundException(`To'lov #${id} topilmadi`);
        return payment;
    }
    async update(id, dto) {
        const payment = await this.findOne(id);
        Object.assign(payment, dto);
        return this.paymentRepository.save(payment);
    }
    async remove(id) {
        const payment = await this.findOne(id);
        await this.paymentRepository.remove(payment);
        return { message: "To'lov o'chirildi" };
    }
    async getThisMonthPayments(page = 1, limit = 10, search) {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        let query = this.paymentRepository
            .createQueryBuilder('payment')
            .leftJoinAndSelect('payment.student', 'student')
            .leftJoinAndSelect('payment.group', 'group')
            .leftJoinAndSelect('payment.teacher', 'teacher')
            .where('payment.paidDate BETWEEN :start AND :end', {
            start: startOfMonth.toISOString().split('T')[0],
            end: endOfMonth.toISOString().split('T')[0],
        })
            .andWhere('payment.isPaid = true')
            .orderBy('payment.paidDate', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);
        if (search) {
            query = query.andWhere('student.fullName ILIKE :search', { search: `%${search}%` });
        }
        const [data, total] = await query.getManyAndCount();
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(payment_entity_1.Payment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map