import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getStats(): Promise<{
        totalStudents: number;
        activeStudents: number;
        leftThisMonth: number;
        totalTeachers: number;
        totalGroups: number;
        unresolvedInquiries: number;
        monthlyStats: any[];
    }>;
}
