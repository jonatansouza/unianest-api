import { Controller, Get } from '@nestjs/common';
import { AldreteService } from './aldrete.service';
@Controller('rpa')
export class AldreteController {
  constructor(private aldreteService: AldreteService) {}

  // @Post('aldrete')
  // @Roles(Role.Admin)
  // async addCategory(@Body() createCategoryDto: CreateCategoryDto[]) {
  //   return this.aldreteService.create(createCategoryDto);
  // }

  @Get('aldrete')
  async findAllAldrete() {
    return this.aldreteService.findAll();
  }
}
