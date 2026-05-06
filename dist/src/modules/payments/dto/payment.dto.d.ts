export declare class CreatePaymentDto {
    studentId: number;
    groupId: number;
    teacherId: number;
    direction: string;
    amount?: number;
    paidDate: string;
}
export declare class UpdatePaymentDto {
    isPaid?: boolean;
    amount?: number;
    paidDate?: string;
}
