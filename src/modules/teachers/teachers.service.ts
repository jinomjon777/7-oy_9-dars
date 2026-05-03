import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from './entities/teacher.entity';
import { CreateTeacherDto, UpdateTeacherDto } from './dto/teacher.dto';

@Injectable()
export class TeachersService {
  constructor(
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
  ) {}

  async create(dto: CreateTeacherDto, photoPath?: string): Promise<Teacher> {
    const teacher = this.teacherRepository.create({
      ...dto,
      photo: photoPath || null,
    });
    return this.teacherRepository.save(teacher);
  }

  async findAll(page = 1, limit = 10) {
    const [data, total] = await this.teacherRepository.findAndCount({
      where: { isActive: true },
      relations: ['groups'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: number): Promise<Teacher> {
    const teacher = await this.teacherRepository.findOne({
      where: { id },
      relations: ['groups', 'groups.students'],
    });
    if (!teacher) throw new NotFoundException(`O'qituvchi #${id} topilmadi`);
    return teacher;
  }

  async update(id: number, dto: UpdateTeacherDto, photoPath?: string): Promise<Teacher> {
    const teacher = await this.findOne(id);
    Object.assign(teacher, dto);
    if (photoPath) teacher.photo = photoPath;
    return this.teacherRepository.save(teacher);
  }

  async remove(id: number): Promise<{ message: string }> {
    const teacher = await this.findOne(id);
    teacher.isActive = false;
    await this.teacherRepository.save(teacher);
    return { message: "O'qituvchi o'chirildi" };
  }

  async count(): Promise<number> {
    return this.teacherRepository.count({ where: { isActive: true } });
  }
}
