import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { ConfigService } from "@nestjs/config"
import { AuthController } from './auth.controller.js';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt-auth.guard.js'

@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configSercive: ConfigService) => {
        const secret = configSercive.get<string>("JWT_SECRET")
        return {
          secret,
          signOptions: {
            expiresIn: '2h'
          }
        }
      }
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard],
  exports: [AuthService, JwtModule]
})
export class AuthModule {}
