import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { CreatePaymentDto, UpdatePaymentDto } from './dto/payment.dto';
export declare class PaymentsService {
    private readonly paymentRepository;
    constructor(paymentRepository: Repository<Payment>);
    create(dto: CreatePaymentDto): Promise<Payment>;
    findAll(page?: number, limit?: number, search?: string): Promise<{
        data: Payment[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: number): Promise<Payment>;
    update(id: number, dto: UpdatePaymentDto): Promise<Payment>;
    remove(id: number): Promise<{
        message: string;
    }>;
    getThisMonthPayments(page?: number, limit?: number, search?: string): Promise<{
        data: Payment[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
}
