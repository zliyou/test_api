import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule } from '@nestjs/config';
import { RedisModule } from '@nestjs-modules/ioredis'
import { PostModule } from './post/post.module.js';

@Module({
  imports: [
    RedisModule.forRoot({
      type: "single",
      options: {
        host: "localhost",
        port: 6379
      }
    }),
    ConfigModule.forRoot({
      isGlobal: true
    }),
    UserModule,
    AuthModule,
    PostModule
  ],
})
export class AppModule {}
