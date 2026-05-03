import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Student } from './entities/student.entity';
import { CreateStudentDto, UpdateStudentDto } from './dto/student.dto';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
  ) {}

  async create(dto: CreateStudentDto, photoPath?: string): Promise<Student> {
    const student = this.studentRepository.create({
      fullName: dto.fullName,
      phoneNumber: dto.phoneNumber,
      direction: dto.direction,
      parentName: dto.parentName || null,
      parentPhone: dto.parentPhone || null,
      photo: photoPath || null,
      groupId: dto.groupId || null,
      isActive: true,
    });
    return this.studentRepository.save(student);
  }

  async findAll(page = 1, limit = 10, search?: string) {
    const where: any = {};
    if (search) {
      where.fullName = ILike(`%${search}%`);
    }
    const [data, total] = await this.studentRepository.findAndCount({
      where,
      relations: ['group', 'group.teacher'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: number): Promise<Student> {
    const student = await this.studentRepository.findOne({
      where: { id },
      relations: ['group', 'group.teacher', 'payments', 'attendances'],
    });
    if (!student) throw new NotFoundException(`Student #${id} topilmadi`);
    return student;
  }

  async update(id: number, dto: UpdateStudentDto, photoPath?: string): Promise<Student> {
    const student = await this.findOne(id);
    if (dto.fullName !== undefined) student.fullName = dto.fullName;
    if (dto.phoneNumber !== undefined) student.phoneNumber = dto.phoneNumber;
    if (dto.direction !== undefined) student.direction = dto.direction;
    if (dto.parentName !== undefined) student.parentName = dto.parentName;
    if (dto.parentPhone !== undefined) student.parentPhone = dto.parentPhone;
    if (dto.groupId !== undefined) student.groupId = dto.groupId || null;
    if (dto.isActive !== undefined) student.isActive = dto.isActive;
    if (photoPath) student.photo = photoPath;
    return this.studentRepository.save(student);
  }

  async remove(id: number): Promise<{ message: string }> {
    const student = await this.findOne(id);
    await this.studentRepository.remove(student);
    return { message: "O'quvchi o'chirildi" };
  }

  async markAsLeft(id: number): Promise<Student> {
    const student = await this.findOne(id);
    student.isActive = false;
    student.leftDate = new Date();
    return this.studentRepository.save(student);
  }

  async getStats() {
    const total = await this.studentRepository.count();
    const active = await this.studentRepository.count({ where: { isActive: true } });
    const inactive = total - active;

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const leftThisMonth = await this.studentRepository
      .createQueryBuilder('s')
      .where('s.is_active = false')
      .andWhere('s.left_date >= :startOfMonth', { startOfMonth })
      .getCount();

    return { total, active, inactive, leftThisMonth };
  }

  async getMonthlyStats() {
    const result = await this.studentRepository
      .createQueryBuilder('s')
      .select("TO_CHAR(DATE_TRUNC('month', s.created_at), 'YYYY-MM')", 'month')
      .addSelect('COUNT(s.id)', 'total')
      .addSelect("SUM(CASE WHEN s.is_active = false THEN 1 ELSE 0 END)", 'left')
      .groupBy("DATE_TRUNC('month', s.created_at)")
      .orderBy("DATE_TRUNC('month', s.created_at)", 'ASC')
      .getRawMany();
    return result;
  }
}