import { Repository } from 'typeorm';
import { Teacher } from './entities/teacher.entity';
import { CreateTeacherDto, UpdateTeacherDto } from './dto/teacher.dto';
export declare class TeachersService {
    private readonly teacherRepository;
    constructor(teacherRepository: Repository<Teacher>);
    create(dto: CreateTeacherDto, photoPath?: string): Promise<Teacher>;
    findAll(page?: number, limit?: number): Promise<{
        data: Teacher[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: number): Promise<Teacher>;
    update(id: number, dto: UpdateTeacherDto, photoPath?: string): Promise<Teacher>;
    remove(id: number): Promise<{
        message: string;
    }>;
    count(): Promise<number>;
}
