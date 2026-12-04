import { PartialType } from '@nestjs/mapped-types';
import { CreatePostDto } from './create-post.dto.js';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { postImageType } from '../entities/post.entity.js';

export class UpdatePostDto extends PartialType(CreatePostDto) {
    @IsOptional()
    id: number

}
