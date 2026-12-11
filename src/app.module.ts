import { Inject, Module } from '@nestjs/common';
import { UserModule } from './user/user.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule } from '@nestjs/config';
import { RedisModule } from '@nestjs-modules/ioredis'
import { PostModule } from './post/post.module.js';
import { CategoryModule } from './category/category.module.js';
import { TagModule } from './tag/tag.module.js';
import { PhotoModule } from './photo/photo.module.js';

@Module({
  imports: [
    RedisModule.forRoot({
      type: "single",
      options: {
        host: "localhost",
        port: 6379,
        maxLoadingRetryTime: 3,
        retryStrategy(times) {
          return Math.min(times * 200, 2000)
        }
      },
    }),
    ConfigModule.forRoot({
      isGlobal: true
    }),
    UserModule,
    AuthModule,
    PostModule,
    CategoryModule,
    TagModule,
    PhotoModule
  ],
})
export class AppModule {}
