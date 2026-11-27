import { NestFactory, Reflector } from '@nestjs/core';
import { ClassSerializerInterceptor } from '@nestjs/common';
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

  app.useGlobalInterceptors(
    new ResponseInterceptor(),
    new ClassSerializerInterceptor(reflector),
  )

  await app.listen(process.env.PORT ?? 3006);
}
await bootstrap();
