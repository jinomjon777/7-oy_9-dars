import { DataSource } from 'typeorm';
import { Student } from '../modules/students/entities/student.entity';
import { Teacher } from '../modules/teachers/entities/teacher.entity';
import { Group } from '../modules/groups/entities/group.entity';
import { Payment } from '../modules/payments/entities/payment.entity';
import { Attendance } from '../modules/attendance/entities/attendance.entity';
import { Inquiry } from '../modules/inquiries/entities/inquiry.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'Inomjon_0105',
  database: process.env.DB_DATABASE || 'crm_panel',
  entities: [Student, Teacher, Group, Payment, Attendance, Inquiry],
  migrations: [__dirname + '/../../migrations/*{.ts,.js}'],
  synchronize: false,
});
