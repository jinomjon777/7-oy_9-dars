import { Group } from '../../groups/entities/group.entity';
import { Payment } from '../../payments/entities/payment.entity';
import { Attendance } from '../../attendance/entities/attendance.entity';
export declare class Student {
    id: number;
    fullName: string;
    phoneNumber: string;
    direction: string;
    parentName: string;
    parentPhone: string;
    photo: string;
    isActive: boolean;
    leftDate: Date;
    group: Group;
    groupId: number;
    payments: Payment[];
    attendances: Attendance[];
    createdAt: Date;
    updatedAt: Date;
}
