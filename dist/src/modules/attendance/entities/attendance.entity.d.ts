import { Student } from '../../students/entities/student.entity';
import { Group } from '../../groups/entities/group.entity';
export declare class Attendance {
    id: number;
    student: Student;
    studentId: number;
    group: Group;
    groupId: number;
    date: Date;
    isPresent: boolean;
    createdAt: Date;
}
