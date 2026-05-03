import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { AttendanceService } from './attendance.service';
import { SaveAttendanceDto } from './dto/attendance.dto';

@ApiTags('Davomat')
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  @ApiOperation({ summary: 'Davomatni saqlash' })
  saveAttendance(@Body() dto: SaveAttendanceDto) {
    return this.attendanceService.saveAttendance(dto);
  }

  @Get('group/:groupId')
  @ApiOperation({ summary: "Guruh davomati (sana bo'yicha)" })
  @ApiQuery({ name: 'date', required: true, type: String, example: '2022-03-07' })
  getByGroupAndDate(
    @Param('groupId', ParseIntPipe) groupId: number,
    @Query('date') date: string,
  ) {
    return this.attendanceService.getAttendanceByGroupAndDate(groupId, date);
  }

  @Get('group/:groupId/history')
  @ApiOperation({ summary: 'Guruh davomat tarixi' })
  getGroupHistory(@Param('groupId', ParseIntPipe) groupId: number) {
    return this.attendanceService.getGroupAttendanceHistory(groupId);
  }

  @Get('group/:groupId/absent')
  @ApiOperation({ summary: "Sana bo'yicha kelmagan o'quvchilar" })
  @ApiQuery({ name: 'date', required: true, type: String })
  getAbsent(
    @Param('groupId', ParseIntPipe) groupId: number,
    @Query('date') date: string,
  ) {
    return this.attendanceService.getAbsentStudentsByDate(groupId, date);
  }

  @Get('student/:studentId')
  @ApiOperation({ summary: "O'quvchi davomati" })
  @ApiQuery({ name: 'groupId', required: false, type: Number })
  getStudentAttendance(
    @Param('studentId', ParseIntPipe) studentId: number,
    @Query('groupId') groupId?: number,
  ) {
    return this.attendanceService.getStudentAttendance(studentId, groupId ? Number(groupId) : undefined);
  }
}
