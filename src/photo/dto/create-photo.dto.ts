import { IsNotEmpty, IsOptional, IsString, IsArray, IsNumber } from 'class-validator';

export class CreatePhotoDto {
  @IsNotEmpty({ message: '请选择分类' })
  @IsNumber({}, { message: '分类ID必须为数字' })
  categoryId: number;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsOptional()
  @IsString()
  thumbUrl?: string;

  @IsOptional()
  @IsString()
  tips?: string;

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true, message: '标签ID必须为数字' })
  tagIds?: number[];

  @IsOptional()
  sort?: number;
}
