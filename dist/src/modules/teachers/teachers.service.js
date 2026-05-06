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
exports.TeachersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const teacher_entity_1 = require("./entities/teacher.entity");
let TeachersService = class TeachersService {
    constructor(teacherRepository) {
        this.teacherRepository = teacherRepository;
    }
    async create(dto, photoPath) {
        const teacher = this.teacherRepository.create({
            ...dto,
            photo: photoPath || null,
        });
        return this.teacherRepository.save(teacher);
    }
    async findAll(page = 1, limit = 10) {
        const [data, total] = await this.teacherRepository.findAndCount({
            where: { isActive: true },
            relations: ['groups'],
            skip: (page - 1) * limit,
            take: limit,
            order: { createdAt: 'DESC' },
        });
        return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    async findOne(id) {
        const teacher = await this.teacherRepository.findOne({
            where: { id },
            relations: ['groups', 'groups.students'],
        });
        if (!teacher)
            throw new common_1.NotFoundException(`O'qituvchi #${id} topilmadi`);
        return teacher;
    }
    async update(id, dto, photoPath) {
        const teacher = await this.findOne(id);
        Object.assign(teacher, dto);
        if (photoPath)
            teacher.photo = photoPath;
        return this.teacherRepository.save(teacher);
    }
    async remove(id) {
        const teacher = await this.findOne(id);
        teacher.isActive = false;
        await this.teacherRepository.save(teacher);
        return { message: "O'qituvchi o'chirildi" };
    }
    async count() {
        return this.teacherRepository.count({ where: { isActive: true } });
    }
};
exports.TeachersService = TeachersService;
exports.TeachersService = TeachersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(teacher_entity_1.Teacher)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TeachersService);
//# sourceMappingURL=teachers.service.js.map