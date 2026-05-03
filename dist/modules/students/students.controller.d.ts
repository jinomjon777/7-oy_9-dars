import { StudentsService } from './students.service';
import { CreateStudentDto, UpdateStudentDto } from './dto/student.dto';
export declare class StudentsController {
    private readonly studentsService;
    constructor(studentsService: StudentsService);
    create(dto: CreateStudentDto, file?: Express.Multer.File): Promise<import("./entities/student.entity").Student>;
    findAll(page: number, limit: number, search?: string): Promise<{
        data: import("./entities/student.entity").Student[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getStats(): Promise<{
        total: number;
        active: number;
        inactive: number;
        leftThisMonth: number;
    }>;
    getMonthlyStats(): Promise<any[]>;
    findOne(id: number): Promise<import("./entities/student.entity").Student>;
    update(id: number, dto: UpdateStudentDto, file?: Express.Multer.File): Promise<import("./entities/student.entity").Student>;
    markAsLeft(id: number): Promise<import("./entities/student.entity").Student>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
