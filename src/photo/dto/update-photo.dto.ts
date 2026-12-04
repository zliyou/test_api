import { PartialType } from '@nestjs/mapped-types';
import { IsOptional } from 'class-validator';
import { CreatePhotoDto } from './create-photo.dto.js';

export class UpdatePhotoDto extends PartialType(CreatePhotoDto) {
  @IsOptional()
  status?: number;
}
