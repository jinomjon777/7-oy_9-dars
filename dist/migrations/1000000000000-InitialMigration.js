"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitialMigration1000000000000 = void 0;
class InitialMigration1000000000000 {
    constructor() {
        this.name = 'InitialMigration1000000000000';
    }
    async up(queryRunner) {
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "teachers" (
        "id" SERIAL PRIMARY KEY,
        "full_name" VARCHAR NOT NULL,
        "phone_number" VARCHAR NOT NULL,
        "photo" VARCHAR,
        "is_active" BOOLEAN NOT NULL DEFAULT true,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now()
      )
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "groups" (
        "id" SERIAL PRIMARY KEY,
        "name" VARCHAR NOT NULL,
        "direction" VARCHAR NOT NULL,
        "class_days" VARCHAR NOT NULL,
        "class_time" VARCHAR NOT NULL,
        "teacher_id" INTEGER,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "FK_groups_teacher" FOREIGN KEY ("teacher_id")
          REFERENCES "teachers"("id") ON DELETE SET NULL
      )
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "students" (
        "id" SERIAL PRIMARY KEY,
        "full_name" VARCHAR NOT NULL,
        "phone_number" VARCHAR NOT NULL,
        "direction" VARCHAR NOT NULL,
        "parent_name" VARCHAR,
        "parent_phone" VARCHAR,
        "photo" VARCHAR,
        "is_active" BOOLEAN NOT NULL DEFAULT true,
        "left_date" DATE,
        "group_id" INTEGER,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "FK_students_group" FOREIGN KEY ("group_id")
          REFERENCES "groups"("id") ON DELETE SET NULL
      )
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "payments" (
        "id" SERIAL PRIMARY KEY,
        "direction" VARCHAR NOT NULL,
        "amount" DECIMAL(10,2) NOT NULL DEFAULT 0,
        "paid_date" DATE NOT NULL,
        "is_paid" BOOLEAN NOT NULL DEFAULT false,
        "student_id" INTEGER,
        "group_id" INTEGER,
        "teacher_id" INTEGER,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "FK_payments_student" FOREIGN KEY ("student_id")
          REFERENCES "students"("id") ON DELETE SET NULL,
        CONSTRAINT "FK_payments_group" FOREIGN KEY ("group_id")
          REFERENCES "groups"("id") ON DELETE SET NULL,
        CONSTRAINT "FK_payments_teacher" FOREIGN KEY ("teacher_id")
          REFERENCES "teachers"("id") ON DELETE SET NULL
      )
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "attendances" (
        "id" SERIAL PRIMARY KEY,
        "date" DATE NOT NULL,
        "is_present" BOOLEAN NOT NULL DEFAULT true,
        "student_id" INTEGER,
        "group_id" INTEGER,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "FK_attendances_student" FOREIGN KEY ("student_id")
          REFERENCES "students"("id") ON DELETE SET NULL,
        CONSTRAINT "FK_attendances_group" FOREIGN KEY ("group_id")
          REFERENCES "groups"("id") ON DELETE SET NULL
      )
    `);
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "inquiries" (
        "id" SERIAL PRIMARY KEY,
        "student_name" VARCHAR NOT NULL,
        "phone_number" VARCHAR NOT NULL,
        "note" TEXT,
        "is_resolved" BOOLEAN NOT NULL DEFAULT false,
        "date" DATE NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now()
      )
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE IF EXISTS "inquiries"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "attendances"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "payments"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "students"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "groups"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "teachers"`);
    }
}
exports.InitialMigration1000000000000 = InitialMigration1000000000000;
//# sourceMappingURL=1000000000000-InitialMigration.js.map