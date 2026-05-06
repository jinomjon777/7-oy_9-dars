"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const student_entity_1 = require("../modules/students/entities/student.entity");
const teacher_entity_1 = require("../modules/teachers/entities/teacher.entity");
const group_entity_1 = require("../modules/groups/entities/group.entity");
const payment_entity_1 = require("../modules/payments/entities/payment.entity");
const attendance_entity_1 = require("../modules/attendance/entities/attendance.entity");
const inquiry_entity_1 = require("../modules/inquiries/entities/inquiry.entity");
const databaseConfig = () => ({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 5432,
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'Inomjon_0105',
    database: process.env.DB_DATABASE || 'crm_panel',
    entities: [student_entity_1.Student, teacher_entity_1.Teacher, group_entity_1.Group, payment_entity_1.Payment, attendance_entity_1.Attendance, inquiry_entity_1.Inquiry],
    migrations: [__dirname + '/../../migrations/*{.ts,.js}'],
    synchronize: false,
    logging: false,
});
exports.databaseConfig = databaseConfig;
//# sourceMappingURL=database.config.js.map