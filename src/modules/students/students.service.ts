import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, ILike } from 'typeorm';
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
      ...dto,
      photo: photoPath || null,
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
    Object.assign(student, dto);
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

    // Students who left this month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const leftThisMonth = await this.studentRepository
      .createQueryBuilder('s')
      .where('s.isActive = false')
      .andWhere('s.leftDate >= :startOfMonth', { startOfMonth })
      .getCount();

    return { total, active, inactive, leftThisMonth };
  }

  async getMonthlyStats() {
    const result = await this.studentRepository
      .createQueryBuilder('s')
      .select("DATE_TRUNC('month', s.created_at)", 'month')
      .addSelect('COUNT(s.id)', 'total')
      .addSelect("SUM(CASE WHEN s.is_active = false THEN 1 ELSE 0 END)", 'left')
      .groupBy("DATE_TRUNC('month', s.created_at)")
      .orderBy('month', 'ASC')
      .getRawMany();

    return result;
  }
}
