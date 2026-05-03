import { AttendanceService } from './attendance.service';
import { SaveAttendanceDto } from './dto/attendance.dto';
export declare class AttendanceController {
    private readonly attendanceService;
    constructor(attendanceService: AttendanceService);
    saveAttendance(dto: SaveAttendanceDto): Promise<{
        message: string;
        count: number;
    }>;
    getByGroupAndDate(groupId: number, date: string): Promise<import("./entities/attendance.entity").Attendance[]>;
    getGroupHistory(groupId: number): Promise<any[]>;
    getAbsent(groupId: number, date: string): Promise<import("../students/entities/student.entity").Student[]>;
    getStudentAttendance(studentId: number, groupId?: number): Promise<import("./entities/attendance.entity").Attendance[]>;
}
