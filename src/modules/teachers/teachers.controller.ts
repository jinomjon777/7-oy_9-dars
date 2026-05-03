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
import { ApiTags, ApiOperation, ApiConsumes } from '@nestjs/swagger';
import { TeachersService } from './teachers.service';
import { CreateTeacherDto, UpdateTeacherDto } from './dto/teacher.dto';

@ApiTags("O'qituvchilar")
@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Post()
  @ApiOperation({ summary: "Yangi o'qituvchi qo'shish" })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: './uploads/teachers',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `teacher-${uniqueSuffix}${extname(file.originalname)}`);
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
  create(@Body() dto: CreateTeacherDto, @UploadedFile() file?: Express.Multer.File) {
    const photoPath = file ? `/uploads/teachers/${file.filename}` : undefined;
    return this.teachersService.create(dto, photoPath);
  }

  @Get()
  @ApiOperation({ summary: "Barcha o'qituvchilarni olish" })
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.teachersService.findAll(page, limit);
  }

  @Get('count')
  @ApiOperation({ summary: "O'qituvchilar soni" })
  count() {
    return this.teachersService.count();
  }

  @Get(':id')
  @ApiOperation({ summary: "O'qituvchini ID bo'yicha olish" })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.teachersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: "O'qituvchini yangilash" })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: diskStorage({
        destination: './uploads/teachers',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `teacher-${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTeacherDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const photoPath = file ? `/uploads/teachers/${file.filename}` : undefined;
    return this.teachersService.update(id, dto, photoPath);
  }

  @Delete(':id')
  @ApiOperation({ summary: "O'qituvchini o'chirish" })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.teachersService.remove(id);
  }
}
