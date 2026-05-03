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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const students_service_1 = require("../students/students.service");
const teachers_service_1 = require("../teachers/teachers.service");
const groups_service_1 = require("../groups/groups.service");
const inquiries_service_1 = require("../inquiries/inquiries.service");
let DashboardService = class DashboardService {
    constructor(studentsService, teachersService, groupsService, inquiriesService) {
        this.studentsService = studentsService;
        this.teachersService = teachersService;
        this.groupsService = groupsService;
        this.inquiriesService = inquiriesService;
    }
    async getDashboardStats() {
        const [studentStats, teacherCount, groupCount, unresolvedInquiries, monthlyStats] = await Promise.all([
            this.studentsService.getStats(),
            this.teachersService.count(),
            this.groupsService.count(),
            this.inquiriesService.countUnresolved(),
            this.studentsService.getMonthlyStats(),
        ]);
        return {
            totalStudents: studentStats.total,
            activeStudents: studentStats.active,
            leftThisMonth: studentStats.leftThisMonth,
            totalTeachers: teacherCount,
            totalGroups: groupCount,
            unresolvedInquiries,
            monthlyStats,
        };
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [students_service_1.StudentsService,
        teachers_service_1.TeachersService,
        groups_service_1.GroupsService,
        inquiries_service_1.InquiriesService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map