import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { EncryptService } from './encrypt.service';
import { JwtStrategy } from './jwt.strategy';
import { MongooseModule } from '@nestjs/mongoose';
import {
  ResetPassword,
  ResetPasswordSchema,
} from './entities/reset-password.schema';
import { MailModule } from 'src/mail/mail.,module';

@Module({
  imports: [
    UsersModule,
    MailModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '999d' },
    }),
    MongooseModule.forFeature([
      { name: ResetPassword.name, schema: ResetPasswordSchema },
    ]),
  ],
  providers: [AuthService, LocalStrategy, EncryptService, JwtStrategy],
  exports: [AuthService, EncryptService],
})
export class AuthModule {}
