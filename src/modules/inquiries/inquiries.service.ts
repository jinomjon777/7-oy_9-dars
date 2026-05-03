import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inquiry } from './entities/inquiry.entity';
import { CreateInquiryDto, UpdateInquiryDto } from './dto/inquiry.dto';

@Injectable()
export class InquiriesService {
  constructor(
    @InjectRepository(Inquiry)
    private readonly inquiryRepository: Repository<Inquiry>,
  ) {}

  async create(dto: CreateInquiryDto): Promise<Inquiry> {
    const inquiry = this.inquiryRepository.create(dto);
    return this.inquiryRepository.save(inquiry);
  }

  async findAll(page = 1, limit = 10) {
    const [data, total] = await this.inquiryRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findByDate(date: string) {
    const inquiries = await this.inquiryRepository.find({
      where: { date: new Date(date) as any },
      order: { createdAt: 'ASC' },
    });
    return inquiries;
  }

  async findToday() {
    const today = new Date().toISOString().split('T')[0];
    return this.findByDate(today);
  }

  async findGroupedByDate() {
    const inquiries = await this.inquiryRepository.find({
      order: { date: 'DESC', createdAt: 'DESC' },
    });

    // Group by date
    const grouped: Record<string, Inquiry[]> = {};
    inquiries.forEach((inquiry) => {
      const dateKey = new Date(inquiry.date).toISOString().split('T')[0];
      if (!grouped[dateKey]) grouped[dateKey] = [];
      grouped[dateKey].push(inquiry);
    });

    return Object.entries(grouped).map(([date, items]) => ({ date, items }));
  }

  async findOne(id: number): Promise<Inquiry> {
    const inquiry = await this.inquiryRepository.findOne({ where: { id } });
    if (!inquiry) throw new NotFoundException(`Murojat #${id} topilmadi`);
    return inquiry;
  }

  async update(id: number, dto: UpdateInquiryDto): Promise<Inquiry> {
    const inquiry = await this.findOne(id);
    Object.assign(inquiry, dto);
    return this.inquiryRepository.save(inquiry);
  }

  async remove(id: number): Promise<{ message: string }> {
    const inquiry = await this.findOne(id);
    await this.inquiryRepository.remove(inquiry);
    return { message: 'Murojat o\'chirildi' };
  }

  async countUnresolved(): Promise<number> {
    return this.inquiryRepository.count({ where: { isResolved: false } });
  }
}
