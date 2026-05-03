import { Repository } from 'typeorm';
import { Group } from './entities/group.entity';
import { CreateGroupDto, UpdateGroupDto } from './dto/group.dto';
export declare class GroupsService {
    private readonly groupRepository;
    constructor(groupRepository: Repository<Group>);
    create(dto: CreateGroupDto): Promise<Group>;
    findAll(page?: number, limit?: number, search?: string): Promise<{
        data: {
            studentCount: number;
            paidCount: number;
            id: number;
            name: string;
            direction: string;
            classDays: string;
            classTime: string;
            teacher: import("../teachers/entities/teacher.entity").Teacher;
            teacherId: number;
            students: import("../students/entities/student.entity").Student[];
            attendances: import("../attendance/entities/attendance.entity").Attendance[];
            payments: import("../payments/entities/payment.entity").Payment[];
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: number): Promise<Group>;
    getGroupWithPaymentStatus(id: number): Promise<{
        group: Group;
        studentsWithPayment: {
            paidThisMonth: boolean;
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
            payments: import("../payments/entities/payment.entity").Payment[];
            attendances: import("../attendance/entities/attendance.entity").Attendance[];
            createdAt: Date;
            updatedAt: Date;
        }[];
        paidCount: number;
        unpaidStudents: {
            paidThisMonth: boolean;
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
            payments: import("../payments/entities/payment.entity").Payment[];
            attendances: import("../attendance/entities/attendance.entity").Attendance[];
            createdAt: Date;
            updatedAt: Date;
        }[];
    }>;
    update(id: number, dto: UpdateGroupDto): Promise<Group>;
    remove(id: number): Promise<{
        message: string;
    }>;
    count(): Promise<number>;
}
