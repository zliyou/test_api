import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { ConfigService } from "@nestjs/config"
import { AuthController } from './auth.controller.js';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt-auth.guard.js'
import { MailerModule } from '@nestjs-modules/mailer';

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: "smtp.163.com",
        port: 465,
        secure: true,
        auth: {
          user: "13102561750@163.com",
          pass: "RYS7i395mfciZWTJ"
        }
      },
      defaults: {
        from: '"You Bei" <13102561750@163.com>'
      }
    }),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configSercive: ConfigService) => {
        const secret = configSercive.get<string>("JWT_SECRET")
        return {
          secret,
          signOptions: {
            expiresIn: '8h'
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
