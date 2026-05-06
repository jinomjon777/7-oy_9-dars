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
exports.GroupsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const group_entity_1 = require("./entities/group.entity");
let GroupsService = class GroupsService {
    constructor(groupRepository) {
        this.groupRepository = groupRepository;
    }
    async create(dto) {
        const group = this.groupRepository.create(dto);
        return this.groupRepository.save(group);
    }
    async findAll(page = 1, limit = 10, search) {
        const where = {};
        if (search) {
            where.name = (0, typeorm_2.ILike)(`%${search}%`);
        }
        const [data, total] = await this.groupRepository.findAndCount({
            where,
            relations: ['teacher', 'students'],
            skip: (page - 1) * limit,
            take: limit,
            order: { createdAt: 'DESC' },
        });
        const enriched = data.map((g) => ({
            ...g,
            studentCount: g.students?.length || 0,
            paidCount: 0,
        }));
        return { data: enriched, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    async findOne(id) {
        const group = await this.groupRepository.findOne({
            where: { id },
            relations: ['teacher', 'students', 'students.payments', 'attendances'],
        });
        if (!group)
            throw new common_1.NotFoundException(`Guruh #${id} topilmadi`);
        return group;
    }
    async getGroupWithPaymentStatus(id) {
        const group = await this.findOne(id);
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth() + 1;
        const studentsWithPayment = await Promise.all(group.students.map(async (student) => {
            const paid = student.payments?.some((p) => {
                const d = new Date(p.paidDate);
                return d.getFullYear() === year && d.getMonth() + 1 === month && p.isPaid;
            });
            return { ...student, paidThisMonth: paid };
        }));
        const paidCount = studentsWithPayment.filter((s) => s.paidThisMonth).length;
        const unpaidStudents = studentsWithPayment.filter((s) => !s.paidThisMonth);
        return { group, studentsWithPayment, paidCount, unpaidStudents };
    }
    async update(id, dto) {
        const group = await this.findOne(id);
        Object.assign(group, dto);
        return this.groupRepository.save(group);
    }
    async remove(id) {
        const group = await this.findOne(id);
        await this.groupRepository.remove(group);
        return { message: 'Guruh o\'chirildi' };
    }
    async count() {
        return this.groupRepository.count();
    }
};
exports.GroupsService = GroupsService;
exports.GroupsService = GroupsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(group_entity_1.Group)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], GroupsService);
//# sourceMappingURL=groups.service.js.map