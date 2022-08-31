import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Post,
} from '@nestjs/common';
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

  @Get()
  async findAll() {
    return this.userService.findAll();
  }
}
