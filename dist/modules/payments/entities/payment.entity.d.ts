import { Student } from '../../students/entities/student.entity';
import { Teacher } from '../../teachers/entities/teacher.entity';
import { Group } from '../../groups/entities/group.entity';
export declare class Payment {
    id: number;
    student: Student;
    studentId: number;
    group: Group;
    groupId: number;
    teacher: Teacher;
    teacherId: number;
    direction: string;
    amount: number;
    paidDate: Date;
    isPaid: boolean;
    createdAt: Date;
}
