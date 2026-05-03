export declare class CreateStudentDto {
    fullName: string;
    phoneNumber: string;
    direction: string;
    parentName?: string;
    parentPhone?: string;
    groupId?: number;
}
export declare class UpdateStudentDto {
    fullName?: string;
    phoneNumber?: string;
    direction?: string;
    parentName?: string;
    parentPhone?: string;
    groupId?: number;
    isActive?: boolean;
}
