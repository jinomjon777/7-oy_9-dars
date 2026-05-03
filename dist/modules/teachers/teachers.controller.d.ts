import { TeachersService } from './teachers.service';
import { CreateTeacherDto, UpdateTeacherDto } from './dto/teacher.dto';
export declare class TeachersController {
    private readonly teachersService;
    constructor(teachersService: TeachersService);
    create(dto: CreateTeacherDto, file?: Express.Multer.File): Promise<import("./entities/teacher.entity").Teacher>;
    findAll(page: number, limit: number): Promise<{
        data: import("./entities/teacher.entity").Teacher[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    count(): Promise<number>;
    findOne(id: number): Promise<import("./entities/teacher.entity").Teacher>;
    update(id: number, dto: UpdateTeacherDto, file?: Express.Multer.File): Promise<import("./entities/teacher.entity").Teacher>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
