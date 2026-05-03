import { Injectable } from '@nestjs/common';
import { StudentsService } from '../students/students.service';
import { TeachersService } from '../teachers/teachers.service';
import { GroupsService } from '../groups/groups.service';
import { InquiriesService } from '../inquiries/inquiries.service';

@Injectable()
export class DashboardService {
  constructor(
    private readonly studentsService: StudentsService,
    private readonly teachersService: TeachersService,
    private readonly groupsService: GroupsService,
    private readonly inquiriesService: InquiriesService,
  ) {}

  async getDashboardStats() {
    const [studentStats, teacherCount, groupCount, unresolvedInquiries, monthlyStats] =
      await Promise.all([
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
}
