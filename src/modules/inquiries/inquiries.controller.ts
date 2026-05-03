import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { InquiriesService } from './inquiries.service';
import { CreateInquiryDto, UpdateInquiryDto } from './dto/inquiry.dto';

@ApiTags('Murojatlar')
@Controller('inquiries')
export class InquiriesController {
  constructor(private readonly inquiriesService: InquiriesService) {}

  @Post()
  @ApiOperation({ summary: "Yangi murojat qo'shish" })
  create(@Body() dto: CreateInquiryDto) {
    return this.inquiriesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Barcha murojatlarni olish (pagination)' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.inquiriesService.findAll(page, limit);
  }

  @Get('grouped')
  @ApiOperation({ summary: "Murojatlarni sana bo'yicha guruhlash" })
  findGrouped() {
    return this.inquiriesService.findGroupedByDate();
  }

  @Get('today')
  @ApiOperation({ summary: 'Bugungi murojatlar' })
  findToday() {
    return this.inquiriesService.findToday();
  }

  @Get('unresolved-count')
  @ApiOperation({ summary: "Hal qilinmagan murojatlar soni" })
  countUnresolved() {
    return this.inquiriesService.countUnresolved();
  }

  @Get('by-date')
  @ApiOperation({ summary: "Sana bo'yicha murojatlar" })
  @ApiQuery({ name: 'date', required: true, type: String, example: '2022-03-26' })
  findByDate(@Query('date') date: string) {
    return this.inquiriesService.findByDate(date);
  }

  @Get(':id')
  @ApiOperation({ summary: "Murojatni ID bo'yicha olish" })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.inquiriesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Murojatni yangilash' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateInquiryDto) {
    return this.inquiriesService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: "Murojatni o'chirish" })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.inquiriesService.remove(id);
  }
}
