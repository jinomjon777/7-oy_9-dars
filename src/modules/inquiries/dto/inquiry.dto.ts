import { IsString, IsOptional, IsBoolean, IsDateString, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateInquiryDto {
  @ApiProperty({ example: 'Muxamadaliyev Ibrohim' })
  @IsString()
  @IsNotEmpty()
  studentName: string;

  @ApiProperty({ example: '+998900113861' })
  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @ApiPropertyOptional({ example: 'Lorem ipsum...' })
  @IsOptional()
  @IsString()
  note?: string;

  @ApiProperty({ example: '2022-01-27' })
  @IsDateString()
  date: string;
}

export class UpdateInquiryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isResolved?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  note?: string;
}
