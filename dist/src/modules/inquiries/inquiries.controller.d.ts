import { InquiriesService } from './inquiries.service';
import { CreateInquiryDto, UpdateInquiryDto } from './dto/inquiry.dto';
export declare class InquiriesController {
    private readonly inquiriesService;
    constructor(inquiriesService: InquiriesService);
    create(dto: CreateInquiryDto): Promise<import("./entities/inquiry.entity").Inquiry>;
    findAll(page: number, limit: number): Promise<{
        data: import("./entities/inquiry.entity").Inquiry[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findGrouped(): Promise<{
        date: string;
        items: import("./entities/inquiry.entity").Inquiry[];
    }[]>;
    findToday(): Promise<import("./entities/inquiry.entity").Inquiry[]>;
    countUnresolved(): Promise<number>;
    findByDate(date: string): Promise<import("./entities/inquiry.entity").Inquiry[]>;
    findOne(id: number): Promise<import("./entities/inquiry.entity").Inquiry>;
    update(id: number, dto: UpdateInquiryDto): Promise<import("./entities/inquiry.entity").Inquiry>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
