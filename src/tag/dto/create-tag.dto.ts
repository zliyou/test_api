import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateTagDto {
  @IsNotEmpty({ message: '请输入标签名称' })
  @IsString()
  @MaxLength(30, { message: '标签名称最多30个字符' })
  name: string;

  @IsOptional()
  @IsString()
  describe?: string;

  @IsOptional()
  sort?: number;
}
