import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  @IsOptional()
  @IsString({ validateIf: (o, v) => v})
  @MaxLength(10, { message: '名称最多10个字符', validateIf: (o, v) => v })
  name?: string;

  @IsNotEmpty({ message: '请输入邮箱' })
  @IsEmail({}, { message: '邮箱格式不正确', validateIf: (o, v) => v })
  email: string;

  @IsNotEmpty({ message: '请输入密码' })
  @MinLength(6, { message: '密码至少6个字符', validateIf: (o, v) => v })
  @MaxLength(32, { message: "密码最多32个字符", validateIf: (o, v) => v })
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
