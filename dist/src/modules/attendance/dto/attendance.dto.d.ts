export declare class AttendanceItemDto {
    studentId: number;
    isPresent: boolean;
}
export declare class SaveAttendanceDto {
    groupId: number;
    date: string;
    attendances: AttendanceItemDto[];
}
