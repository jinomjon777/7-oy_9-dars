import { Repository } from 'typeorm';
import { Inquiry } from './entities/inquiry.entity';
import { CreateInquiryDto, UpdateInquiryDto } from './dto/inquiry.dto';
export declare class InquiriesService {
    private readonly inquiryRepository;
    constructor(inquiryRepository: Repository<Inquiry>);
    create(dto: CreateInquiryDto): Promise<Inquiry>;
    findAll(page?: number, limit?: number): Promise<{
        data: Inquiry[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findByDate(date: string): Promise<Inquiry[]>;
    findToday(): Promise<Inquiry[]>;
    findGroupedByDate(): Promise<{
        date: string;
        items: Inquiry[];
    }[]>;
    findOne(id: number): Promise<Inquiry>;
    update(id: number, dto: UpdateInquiryDto): Promise<Inquiry>;
    remove(id: number): Promise<{
        message: string;
    }>;
    countUnresolved(): Promise<number>;
}
