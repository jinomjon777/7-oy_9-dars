import { Teacher } from '../../teachers/entities/teacher.entity';
import { Student } from '../../students/entities/student.entity';
import { Attendance } from '../../attendance/entities/attendance.entity';
import { Payment } from '../../payments/entities/payment.entity';
export declare class Group {
    id: number;
    name: string;
    direction: string;
    classDays: string;
    classTime: string;
    teacher: Teacher;
    teacherId: number;
    students: Student[];
    attendances: Attendance[];
    payments: Payment[];
    createdAt: Date;
    updatedAt: Date;
}
