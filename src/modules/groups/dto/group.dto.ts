import { IsString, IsOptional, IsNumber, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateGroupDto {
  @ApiProperty({ example: 'Informatika' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Informatika' })
  @IsString()
  @IsNotEmpty()
  direction: string;

  @ApiProperty({ example: 'DU-CHOR-JUMA' })
  @IsString()
  @IsNotEmpty()
  classDays: string;

  @ApiProperty({ example: '14:00-16:00' })
  @IsString()
  @IsNotEmpty()
  classTime: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  teacherId: number;
}

export class UpdateGroupDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  direction?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  classDays?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  classTime?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  teacherId?: number;
}
