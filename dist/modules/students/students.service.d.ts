import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';
import { CreateStudentDto, UpdateStudentDto } from './dto/student.dto';
export declare class StudentsService {
    private readonly studentRepository;
    constructor(studentRepository: Repository<Student>);
    create(dto: CreateStudentDto, photoPath?: string): Promise<Student>;
    findAll(page?: number, limit?: number, search?: string): Promise<{
        data: Student[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: number): Promise<Student>;
    update(id: number, dto: UpdateStudentDto, photoPath?: string): Promise<Student>;
    remove(id: number): Promise<{
        message: string;
    }>;
    markAsLeft(id: number): Promise<Student>;
    getStats(): Promise<{
        total: number;
        active: number;
        inactive: number;
        leftThisMonth: number;
    }>;
    getMonthlyStats(): Promise<any[]>;
}
