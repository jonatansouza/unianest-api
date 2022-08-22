import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MailService } from 'src/mail/mail.service';
import { UsersService } from 'src/users/users.service';
import { EncryptService } from './encrypt.service';
import {
  ResetPassword,
  ResetPasswordDocument,
} from './entities/reset-password.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(ResetPassword.name)
    private readonly resetPasswordModel: Model<ResetPasswordDocument>,
    private usersService: UsersService,
    private jwtService: JwtService,
    private encryptService: EncryptService,
    private mailService: MailService,
  ) {}

  async validateUser(identity: string, pass: string): Promise<any> {
    const user = await this.usersService.findByIdentity(identity);
    if (!user) return null;

    const isMatch = await this.encryptService.compare(pass, user.password);
    if (!isMatch) return null;

    const { ...result } = user;
    return result;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async resetPassword(identity: string) {
    const user = await this.usersService.findByIdentity(identity);
    if (!user)
      return Promise.reject({
        message: 'CRM / COREN não encontrado',
      });

    const payload = {
      username: user.email,
      sub: user.id,
    };

    const jwt = this.jwtService.sign(payload);
    const token = this.generateNumericToken();
    const rp = new this.resetPasswordModel({ jwt, token, email: user.email });
    await rp.save();
    await this.mailService.sendRecoveryPasswordToken(user, token);
    const email = this.maskEmail(user.email);
    return { email };
  }

  async changePasswordByToken(token, password) {
    if (!password)
      return Promise.reject({
        message: 'Senha inválida',
      });

    const passModel = await this.resetPasswordModel
      .findOne({
        token,
      })
      .exec();
    if (!passModel)
      return Promise.reject({
        message: 'Token numérico inválido',
      });

    const user = await this.usersService.findByEmail(passModel.email);
    await passModel.delete();
    return this.usersService.updatePassword(user.id, password);
  }

  maskEmail(email = '') {
    return email.replace(
      /^(.)(.*)(.@.*)$/,
      (_, a, b, c) => a + b.replace(/./g, '*') + c,
    );
  }

  generateNumericToken() {
    const date = new Date().getTime().toString();
    return date.slice(date.length - 4, date.length);
  }
}
