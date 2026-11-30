import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  MaxLength,
  ValidateIf,
  Matches,
} from 'class-validator';

export class CreateUserDto {
  @IsOptional()
  @IsString()
  @MaxLength(50, { message: '名称最多50个字符' })
  name?: string;

  @IsNotEmpty({ message: '请输入邮箱' })
  @IsEmail({}, { message: '邮箱格式不正确' })
  email: string;

  @IsNotEmpty({ message: '请输入密码' })
  @MaxLength(32, { message: '密码最多32个字符' })
  password: string;

  @IsNotEmpty({ message: '请输入验证码' })
  @IsString()
  code?: string;

  @IsOptional()
  @IsString()
  describe?: string;

  @IsOptional()
  @IsString()
  avatar?: string;
}
