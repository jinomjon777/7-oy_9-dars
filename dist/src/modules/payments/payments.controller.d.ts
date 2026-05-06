import { PaymentsService } from './payments.service';
import { CreatePaymentDto, UpdatePaymentDto } from './dto/payment.dto';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    create(dto: CreatePaymentDto): Promise<import("./entities/payment.entity").Payment>;
    findAll(page: number, limit: number, search?: string): Promise<{
        data: import("./entities/payment.entity").Payment[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getThisMonth(page: number, limit: number, search?: string): Promise<{
        data: import("./entities/payment.entity").Payment[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: number): Promise<import("./entities/payment.entity").Payment>;
    update(id: number, dto: UpdatePaymentDto): Promise<import("./entities/payment.entity").Payment>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
