import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ApiTags, ApiOperation, ApiQuery, ApiConsumes } from '@nestjs/swagger';
import { StudentsService } from './students.service';
import { CreateStudentDto, UpdateStudentDto } from './dto/student.dto';

@ApiTags("O'quvchilar")
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  @ApiOperation({ summary: "Yangi o'quvchi qo'shish" })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: './uploads/students',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `student-${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/i)) {
          return cb(new Error('Faqat rasm fayllari qabul qilinadi!'), false);
        }
        cb(null, true);
      },
    }),
  )
  create(@Body() dto: CreateStudentDto, @UploadedFile() file?: Express.Multer.File) {
    const photoPath = file ? `/uploads/students/${file.filename}` : undefined;
    return this.studentsService.create(dto, photoPath);
  }

  @Get()
  @ApiOperation({ summary: "Barcha o'quvchilarni olish" })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('search') search?: string,
  ) {
    return this.studentsService.findAll(page, limit, search);
  }

  @Get('stats')
  @ApiOperation({ summary: "O'quvchilar statistikasi" })
  getStats() {
    return this.studentsService.getStats();
  }

  @Get('monthly-stats')
  @ApiOperation({ summary: 'Oylik statistika (grafik uchun)' })
  getMonthlyStats() {
    return this.studentsService.getMonthlyStats();
  }

  @Get(':id')
  @ApiOperation({ summary: "O'quvchini ID bo'yicha olish" })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: "O'quvchini yangilash" })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: './uploads/students',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `student-${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStudentDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const photoPath = file ? `/uploads/students/${file.filename}` : undefined;
    return this.studentsService.update(id, dto, photoPath);
  }

  @Patch(':id/mark-left')
  @ApiOperation({ summary: "O'quvchini tark etgan deb belgilash" })
  markAsLeft(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.markAsLeft(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: "O'quvchini o'chirish" })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.remove(id);
  }
}
