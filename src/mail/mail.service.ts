import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';
import { User } from 'src/users/entities/user.schema';

@Injectable()
export class MailService {
  constructor(private mailerService: MailerService) {}

  async sendRecoveryPasswordToken(user: User, code: string) {
    const to = user.email;
    const name = user.name;
    await this.mailerService.sendMail({
      to,
      from: '"Suporte Unianest" <noreply.unianest@gmail.com>',
      subject: '[Unianest] Código de recuperação de senha',
      template: './recovery',
      context: {
        name,
        code,
      },
    });
  }
}
