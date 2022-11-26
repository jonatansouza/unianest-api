import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Roles } from 'src/auth/role.decorator';
import { Role } from 'src/auth/role.enum';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateAllowedUserDto } from './create-allowed-user.dto';
import { UsersService } from './users.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('users')
export class UsersController {
  constructor(private userService: UsersService) {}

  @Post('allowed')
  @Roles(Role.Admin)
  async addAllowedUser(@Body() createAllowedUserDto: CreateAllowedUserDto) {
    this.userService.createAllowed(createAllowedUserDto);
  }

  @Get('allowed')
  @Roles(Role.Admin)
  async findAllowedUser() {
    return this.userService.findAllAllowed();
  }

  @Get()
  @Roles(Role.Admin)
  async findAll() {
    return this.userService.findAll();
  }

  @Get('profile')
  @Roles(Role.User)
  async profile(@Req() req) {
    const { username } = req.user;
    const { identity, email, name } = await this.userService.findByIdentity(
      username,
    );
    return {
      identity,
      email,
      name,
    };
  }
}
