import { StudentsService } from '../students/students.service';
import { TeachersService } from '../teachers/teachers.service';
import { GroupsService } from '../groups/groups.service';
import { InquiriesService } from '../inquiries/inquiries.service';
export declare class DashboardService {
    private readonly studentsService;
    private readonly teachersService;
    private readonly groupsService;
    private readonly inquiriesService;
    constructor(studentsService: StudentsService, teachersService: TeachersService, groupsService: GroupsService, inquiriesService: InquiriesService);
    getDashboardStats(): Promise<{
        totalStudents: number;
        activeStudents: number;
        leftThisMonth: number;
        totalTeachers: number;
        totalGroups: number;
        unresolvedInquiries: number;
        monthlyStats: any[];
    }>;
}
