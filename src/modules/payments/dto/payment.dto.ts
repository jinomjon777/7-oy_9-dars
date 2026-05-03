import { IsString, IsOptional, IsNumber, IsBoolean, IsDateString, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePaymentDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  studentId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  groupId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  teacherId: number;

  @ApiProperty({ example: 'Matematika' })
  @IsString()
  @IsNotEmpty()
  direction: string;

  @ApiPropertyOptional({ example: 500000 })
  @IsOptional()
  @IsNumber()
  amount?: number;

  @ApiProperty({ example: '2022-03-05' })
  @IsDateString()
  paidDate: string;
}

export class UpdatePaymentDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isPaid?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  amount?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  paidDate?: string;
}
