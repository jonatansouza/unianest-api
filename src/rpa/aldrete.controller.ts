import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Roles } from 'src/auth/role.decorator';
import { Role } from 'src/auth/role.enum';
import { RolesGuard } from 'src/auth/roles.guard';
import { AldreteService } from './aldrete.service';
import { CreateCategoryDto } from './create-category.dto';
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('rpa')
export class AldreteController {
  constructor(private aldreteService: AldreteService) {}

  @Post('aldrete')
  @Roles(Role.Admin)
  async addCategory(@Body() createCategoryDto: CreateCategoryDto[]) {
    return this.aldreteService.create(createCategoryDto);
  }

  @Get('aldrete')
  @Roles(Role.User)
  async findAllAldrete() {
    return this.aldreteService.findAll();
  }
}
