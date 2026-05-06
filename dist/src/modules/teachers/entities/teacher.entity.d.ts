import { Group } from '../../groups/entities/group.entity';
export declare class Teacher {
    id: number;
    fullName: string;
    phoneNumber: string;
    photo: string;
    isActive: boolean;
    groups: Group[];
    createdAt: Date;
    updatedAt: Date;
}
