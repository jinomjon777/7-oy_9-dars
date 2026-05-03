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
exports.AttendanceService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const attendance_entity_1 = require("./entities/attendance.entity");
let AttendanceService = class AttendanceService {
    constructor(attendanceRepository) {
        this.attendanceRepository = attendanceRepository;
    }
    async saveAttendance(dto) {
        const { groupId, date, attendances } = dto;
        await this.attendanceRepository
            .createQueryBuilder()
            .delete()
            .where('group_id = :groupId AND date = :date', { groupId, date })
            .execute();
        const records = attendances.map((a) => this.attendanceRepository.create({
            groupId,
            studentId: a.studentId,
            date: new Date(date),
            isPresent: a.isPresent,
        }));
        await this.attendanceRepository.save(records);
        return { message: 'Davomat saqlandi', count: records.length };
    }
    async getAttendanceByGroupAndDate(groupId, date) {
        const attendances = await this.attendanceRepository.find({
            where: { groupId, date: new Date(date) },
            relations: ['student'],
        });
        return attendances;
    }
    async getGroupAttendanceHistory(groupId) {
        const result = await this.attendanceRepository
            .createQueryBuilder('a')
            .select('a.date', 'date')
            .addSelect('COUNT(a.id)', 'total')
            .addSelect("SUM(CASE WHEN a.is_present = false THEN 1 ELSE 0 END)", 'absent')
            .where('a.group_id = :groupId', { groupId })
            .groupBy('a.date')
            .orderBy('a.date', 'DESC')
            .limit(30)
            .getRawMany();
        return result;
    }
    async getAbsentStudentsByDate(groupId, date) {
        const absentees = await this.attendanceRepository.find({
            where: { groupId, date: new Date(date), isPresent: false },
            relations: ['student'],
        });
        return absentees.map((a) => a.student);
    }
    async getStudentAttendance(studentId, groupId) {
        const where = { studentId };
        if (groupId)
            where.groupId = groupId;
        const records = await this.attendanceRepository.find({
            where,
            order: { date: 'DESC' },
        });
        return records;
    }
};
exports.AttendanceService = AttendanceService;
exports.AttendanceService = AttendanceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(attendance_entity_1.Attendance)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AttendanceService);
//# sourceMappingURL=attendance.service.js.map