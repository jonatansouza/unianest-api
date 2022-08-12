import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CreateUserDto } from './create-user.dto';
import { CreateAllowedUserDto } from './create-allowed-user.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private userService: UsersService) {}

  @Post('allowed')
  async addAllowedUser(@Body() createAllowedUserDto: CreateAllowedUserDto) {
    this.userService.createAllowed(createAllowedUserDto);
  }

  @Get('allowed')
  async findAllowedUser() {
    return this.userService.findAllAllowed();
  }

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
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

  @Get()
  async findAll() {
    return this.userService.findAll();
  }
}
