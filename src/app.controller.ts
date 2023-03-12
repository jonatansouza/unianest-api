import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Request,
  StreamableFile,
  UseGuards
} from '@nestjs/common';
import { createReadStream } from 'fs';
import { join } from 'path';
import { AuthService } from './auth/auth.service';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { LocalAuthGuard } from './auth/local-auth.guard';
import { AldreteService } from './general/aldrete.service';
import { GeneralService } from './general/general.service';
import { PatientsService } from './patients/patients.service';
import { PdfUnianestService } from './pdf/pdf.service';
import { CreateUserDto } from './users/create-user.dto';
import { UsersService } from './users/users.service';

@Controller()
export class AppController {
  constructor(
    private authService: AuthService,
    private userService: UsersService,
    private aldreteService: AldreteService,
    private generalService: GeneralService,
    private patientService: PatientsService,
    private pdfUnianestService: PdfUnianestService,
  ) {
    this.userService.createAdmins();
    this.userService.createAllAllowedUsers();
    this.aldreteService.createBaseAldrete();
    this.generalService.createOptions();
    this.generalService.createCids();
  }

  @Get('/')
  async welcome() {
    return {
      api: 'unianest',
    };
  }

  @UseGuards(LocalAuthGuard)
  @Post('auth/login')
  async login(@Request() { user }) {
    return this.authService.login(user);
  }

  @Post('auth/reset')
  async reset(@Request() { body }) {
    try {
      const { email } = await this.authService.resetPassword(body?.identity);
      return {
        email,
      };
    } catch (error) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Post('auth/token')
  async token(@Request() { body }) {
    try {
      const { token } = body;
      const user = await this.authService.validateTokenAndGetUser(token);
      return this.authService.login(user);
    } catch (error) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @UseGuards(JwtAuthGuard)
  @HttpCode(204)
  @Post('auth/password')
  async password(@Request() req) {
    try {
      const { password, currentPassword } = req.body;
      const user = await this.authService.changePassword(
        req.user.userId,
        password,
        currentPassword,
      );
      return user;
    } catch (error) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @UseGuards(JwtAuthGuard)
  @HttpCode(204)
  @Post('auth/passwordFromToken')
  async passwordFromToken(@Request() req) {
    try {
      const { password } = req.body;
      const user = await this.authService.changePasswordFromToken(
        req.user.userId,
        password,
      );
      return user;
    } catch (error) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Post('auth/register')
  async register(@Body() createUserDto: CreateUserDto) {
    try {
      await this.userService.create(createUserDto);
    } catch (error) {
      throw new HttpException(
        {
          status: HttpStatus.FORBIDDEN,
          error,
        },
        HttpStatus.FORBIDDEN,
      );
    }
  }

  @Get('reports/:id')
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'attachment; filename="relatorio.pdf"')
  async report(@Param('id') id) {
    const patient = await this.patientService.findById(id);
    try {
      const result = await this.pdfUnianestService.generatePdf(patient);
      const file = createReadStream(join(result.filename));
      return new StreamableFile(file);
    } catch (e) {
      return `Error ${JSON.stringify(e)}`;
    }
  }
}
