import { NestFactory, Reflector } from '@nestjs/core';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from './app.module.js';
import { ResponseInterceptor } from './common/interceptors/response/response.interceptor.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import { JwtAuthGuard } from './auth/jwt-auth.guard.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('/api')

  const reflector = app.get(Reflector);

  app.useGlobalFilters(new AllExceptionsFilter())

  app.useGlobalGuards(new JwtAuthGuard(app.get(JwtService), reflector))

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,                  // 自动过滤掉 DTO 中未定义的字段
    // forbidNonWhitelisted: true,    // 移除：不再对未定义字段报错，只是静默过滤
    transform: true,                  // 自动转换类型（如 string → number）
  }))

  app.useGlobalInterceptors(
    new ResponseInterceptor(),
    new ClassSerializerInterceptor(reflector),
  )

  await app.listen(process.env.PORT ?? 3006);
}
await bootstrap();
