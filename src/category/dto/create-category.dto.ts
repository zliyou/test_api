import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  @IsNotEmpty({ message: '请输入分类名称' })
  @IsString()
  @MaxLength(50, { message: '分类名称最多50个字符' })
  name: string;

  @IsOptional()
  @IsString()
  describe?: string;

  @IsOptional()
  @IsString()
  cover?: string;

  @IsOptional()
  sort?: number;
}
