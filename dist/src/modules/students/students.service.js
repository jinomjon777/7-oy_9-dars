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
exports.StudentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const student_entity_1 = require("./entities/student.entity");
let StudentsService = class StudentsService {
    constructor(studentRepository) {
        this.studentRepository = studentRepository;
    }
    async create(dto, photoPath) {
        const student = this.studentRepository.create({
            fullName: dto.fullName,
            phoneNumber: dto.phoneNumber,
            direction: dto.direction,
            parentName: dto.parentName || null,
            parentPhone: dto.parentPhone || null,
            photo: photoPath || null,
            groupId: dto.groupId || null,
            isActive: true,
        });
        return this.studentRepository.save(student);
    }
    async findAll(page = 1, limit = 10, search) {
        const where = {};
        if (search) {
            where.fullName = (0, typeorm_2.ILike)(`%${search}%`);
        }
        const [data, total] = await this.studentRepository.findAndCount({
            where,
            relations: ['group', 'group.teacher'],
            skip: (page - 1) * limit,
            take: limit,
            order: { createdAt: 'DESC' },
        });
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    async findOne(id) {
        const student = await this.studentRepository.findOne({
            where: { id },
            relations: ['group', 'group.teacher', 'payments', 'attendances'],
        });
        if (!student)
            throw new common_1.NotFoundException(`Student #${id} topilmadi`);
        return student;
    }
    async update(id, dto, photoPath) {
        const student = await this.findOne(id);
        if (dto.fullName !== undefined)
            student.fullName = dto.fullName;
        if (dto.phoneNumber !== undefined)
            student.phoneNumber = dto.phoneNumber;
        if (dto.direction !== undefined)
            student.direction = dto.direction;
        if (dto.parentName !== undefined)
            student.parentName = dto.parentName;
        if (dto.parentPhone !== undefined)
            student.parentPhone = dto.parentPhone;
        if (dto.groupId !== undefined)
            student.groupId = dto.groupId || null;
        if (dto.isActive !== undefined)
            student.isActive = dto.isActive;
        if (photoPath)
            student.photo = photoPath;
        return this.studentRepository.save(student);
    }
    async remove(id) {
        const student = await this.findOne(id);
        await this.studentRepository.remove(student);
        return { message: "O'quvchi o'chirildi" };
    }
    async markAsLeft(id) {
        const student = await this.findOne(id);
        student.isActive = false;
        student.leftDate = new Date();
        return this.studentRepository.save(student);
    }
    async getStats() {
        const total = await this.studentRepository.count();
        const active = await this.studentRepository.count({ where: { isActive: true } });
        const inactive = total - active;
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const leftThisMonth = await this.studentRepository
            .createQueryBuilder('s')
            .where('s.is_active = false')
            .andWhere('s.left_date >= :startOfMonth', { startOfMonth })
            .getCount();
        return { total, active, inactive, leftThisMonth };
    }
    async getMonthlyStats() {
        const result = await this.studentRepository
            .createQueryBuilder('s')
            .select("TO_CHAR(DATE_TRUNC('month', s.created_at), 'YYYY-MM')", 'month')
            .addSelect('COUNT(s.id)', 'total')
            .addSelect("SUM(CASE WHEN s.is_active = false THEN 1 ELSE 0 END)", 'left')
            .groupBy("DATE_TRUNC('month', s.created_at)")
            .orderBy("DATE_TRUNC('month', s.created_at)", 'ASC')
            .getRawMany();
        return result;
    }
};
exports.StudentsService = StudentsService;
exports.StudentsService = StudentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(student_entity_1.Student)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], StudentsService);
//# sourceMappingURL=students.service.js.map