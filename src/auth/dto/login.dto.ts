import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength, ValidateIf } from 'class-validator';

export class AuthLoginDto {
  @IsNotEmpty({ message: '请输入邮箱' })
  @IsEmail({}, { message: '邮箱格式不正确' })
  email: string;

  @IsNotEmpty({ message: '请输入密码' })
  @ValidateIf((_obj, value) => value)
  @MinLength(6, { message: '密码至少6个字符' })
  @MaxLength(32, { message: "密码最多32个字符" })
  password: string;

  @IsNotEmpty({ message: '请输入验证码' })
  @IsString()
  code: string;
}
