import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Group } from './entities/group.entity';
import { CreateGroupDto, UpdateGroupDto } from './dto/group.dto';

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Group)
    private readonly groupRepository: Repository<Group>,
  ) {}

  async create(dto: CreateGroupDto): Promise<Group> {
    const group = this.groupRepository.create(dto);
    return this.groupRepository.save(group);
  }

  async findAll(page = 1, limit = 10, search?: string) {
    const where: any = {};
    if (search) {
      where.name = ILike(`%${search}%`);
    }
    const [data, total] = await this.groupRepository.findAndCount({
      where,
      relations: ['teacher', 'students'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    const enriched = data.map((g) => ({
      ...g,
      studentCount: g.students?.length || 0,
      paidCount: 0,
    }));

    return { data: enriched, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: number): Promise<Group> {
    const group = await this.groupRepository.findOne({
      where: { id },
      relations: ['teacher', 'students', 'students.payments', 'attendances'],
    });
    if (!group) throw new NotFoundException(`Guruh #${id} topilmadi`);
    return group;
  }

  async getGroupWithPaymentStatus(id: number) {
    const group = await this.findOne(id);
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    const studentsWithPayment = await Promise.all(
      group.students.map(async (student) => {
        const paid = student.payments?.some((p) => {
          const d = new Date(p.paidDate);
          return d.getFullYear() === year && d.getMonth() + 1 === month && p.isPaid;
        });
        return { ...student, paidThisMonth: paid };
      }),
    );

    const paidCount = studentsWithPayment.filter((s) => s.paidThisMonth).length;
    const unpaidStudents = studentsWithPayment.filter((s) => !s.paidThisMonth);

    return { group, studentsWithPayment, paidCount, unpaidStudents };
  }

  async update(id: number, dto: UpdateGroupDto): Promise<Group> {
    const group = await this.findOne(id);
    Object.assign(group, dto);
    return this.groupRepository.save(group);
  }

  async remove(id: number): Promise<{ message: string }> {
    const group = await this.findOne(id);
    await this.groupRepository.remove(group);
    return { message: 'Guruh o\'chirildi' };
  }

  async count(): Promise<number> {
    return this.groupRepository.count();
  }
}
