import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './entities/attendance.entity';
import { SaveAttendanceDto } from './dto/attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepository: Repository<Attendance>,
  ) {}

  async saveAttendance(dto: SaveAttendanceDto) {
    const { groupId, date, attendances } = dto;

    // Delete existing attendance for that group on that date
    await this.attendanceRepository
      .createQueryBuilder()
      .delete()
      .where('group_id = :groupId AND date = :date', { groupId, date })
      .execute();

    // Save new attendance records
    const records = attendances.map((a) =>
      this.attendanceRepository.create({
        groupId,
        studentId: a.studentId,
        date: new Date(date),
        isPresent: a.isPresent,
      }),
    );

    await this.attendanceRepository.save(records);
    return { message: 'Davomat saqlandi', count: records.length };
  }

  async getAttendanceByGroupAndDate(groupId: number, date: string) {
    const attendances = await this.attendanceRepository.find({
      where: { groupId, date: new Date(date) as any },
      relations: ['student'],
    });
    return attendances;
  }

  async getGroupAttendanceHistory(groupId: number) {
    const result = await this.attendanceRepository
      .createQueryBuilder('a')
      .select('a.date', 'date')
      .addSelect('COUNT(a.id)', 'total')
      .addSelect("SUM(CASE WHEN a.is_present = false THEN 1 ELSE 0 END)", 'absent')
      .where('a.group_id = :groupId', { groupId })
      .groupBy('a.date')
      .orderBy('a.date', 'DESC')
      .limit(30)
      .getRawMany();

    return result;
  }

  async getAbsentStudentsByDate(groupId: number, date: string) {
    const absentees = await this.attendanceRepository.find({
      where: { groupId, date: new Date(date) as any, isPresent: false },
      relations: ['student'],
    });
    return absentees.map((a) => a.student);
  }

  async getStudentAttendance(studentId: number, groupId?: number) {
    const where: any = { studentId };
    if (groupId) where.groupId = groupId;

    const records = await this.attendanceRepository.find({
      where,
      order: { date: 'DESC' },
    });
    return records;
  }
}
