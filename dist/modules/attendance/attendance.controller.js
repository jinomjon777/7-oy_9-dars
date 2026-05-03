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
exports.AttendanceController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const attendance_service_1 = require("./attendance.service");
const attendance_dto_1 = require("./dto/attendance.dto");
let AttendanceController = class AttendanceController {
    constructor(attendanceService) {
        this.attendanceService = attendanceService;
    }
    saveAttendance(dto) {
        return this.attendanceService.saveAttendance(dto);
    }
    getByGroupAndDate(groupId, date) {
        return this.attendanceService.getAttendanceByGroupAndDate(groupId, date);
    }
    getGroupHistory(groupId) {
        return this.attendanceService.getGroupAttendanceHistory(groupId);
    }
    getAbsent(groupId, date) {
        return this.attendanceService.getAbsentStudentsByDate(groupId, date);
    }
    getStudentAttendance(studentId, groupId) {
        return this.attendanceService.getStudentAttendance(studentId, groupId ? Number(groupId) : undefined);
    }
};
exports.AttendanceController = AttendanceController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Davomatni saqlash' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [attendance_dto_1.SaveAttendanceDto]),
    __metadata("design:returntype", void 0)
], AttendanceController.prototype, "saveAttendance", null);
__decorate([
    (0, common_1.Get)('group/:groupId'),
    (0, swagger_1.ApiOperation)({ summary: "Guruh davomati (sana bo'yicha)" }),
    (0, swagger_1.ApiQuery)({ name: 'date', required: true, type: String, example: '2022-03-07' }),
    __param(0, (0, common_1.Param)('groupId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", void 0)
], AttendanceController.prototype, "getByGroupAndDate", null);
__decorate([
    (0, common_1.Get)('group/:groupId/history'),
    (0, swagger_1.ApiOperation)({ summary: 'Guruh davomat tarixi' }),
    __param(0, (0, common_1.Param)('groupId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AttendanceController.prototype, "getGroupHistory", null);
__decorate([
    (0, common_1.Get)('group/:groupId/absent'),
    (0, swagger_1.ApiOperation)({ summary: "Sana bo'yicha kelmagan o'quvchilar" }),
    (0, swagger_1.ApiQuery)({ name: 'date', required: true, type: String }),
    __param(0, (0, common_1.Param)('groupId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", void 0)
], AttendanceController.prototype, "getAbsent", null);
__decorate([
    (0, common_1.Get)('student/:studentId'),
    (0, swagger_1.ApiOperation)({ summary: "O'quvchi davomati" }),
    (0, swagger_1.ApiQuery)({ name: 'groupId', required: false, type: Number }),
    __param(0, (0, common_1.Param)('studentId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('groupId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], AttendanceController.prototype, "getStudentAttendance", null);
exports.AttendanceController = AttendanceController = __decorate([
    (0, swagger_1.ApiTags)('Davomat'),
    (0, common_1.Controller)('attendance'),
    __metadata("design:paramtypes", [attendance_service_1.AttendanceService])
], AttendanceController);
//# sourceMappingURL=attendance.controller.js.map