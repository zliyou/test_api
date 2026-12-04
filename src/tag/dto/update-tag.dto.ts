import { PartialType } from '@nestjs/mapped-types';
import { IsOptional } from 'class-validator';
import { CreateTagDto } from './create-tag.dto.js';

export class UpdateTagDto extends PartialType(CreateTagDto) {
  @IsOptional()
  status?: number;
}
