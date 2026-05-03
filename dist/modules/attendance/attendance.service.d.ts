import { Repository } from 'typeorm';
import { Attendance } from './entities/attendance.entity';
import { SaveAttendanceDto } from './dto/attendance.dto';
export declare class AttendanceService {
    private readonly attendanceRepository;
    constructor(attendanceRepository: Repository<Attendance>);
    saveAttendance(dto: SaveAttendanceDto): Promise<{
        message: string;
        count: number;
    }>;
    getAttendanceByGroupAndDate(groupId: number, date: string): Promise<Attendance[]>;
    getGroupAttendanceHistory(groupId: number): Promise<any[]>;
    getAbsentStudentsByDate(groupId: number, date: string): Promise<import("../students/entities/student.entity").Student[]>;
    getStudentAttendance(studentId: number, groupId?: number): Promise<Attendance[]>;
}
