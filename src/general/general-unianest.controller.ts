import { Controller, Get } from '@nestjs/common';
import { AldreteService } from './aldrete.service';
import { GeneralService } from './general.service';

@Controller('general')
export class GeneralUnianestController {
  constructor(
    public generalService: GeneralService,
    public aldreteService: AldreteService,
  ) {}

  @Get('dropdowns')
  async dropdowns() {
    const yesOrNots = await this.generalService.findYesOrNot();
    const bromages = await this.generalService.findBromages();
    const positions = await this.generalService.findPositions();
    return {
      yesOrNots,
      bromages,
      positions,
    };
  }
  @Get('yesornot')
  async getYesOrNot() {
    return this.generalService.findYesOrNot();
  }

  @Get('positions')
  async getPositions() {
    return this.generalService.findPositions();
  }

  @Get('bromages')
  async getBromage() {
    return this.generalService.findBromages();
  }
  @Get('aldrete')
  async aldrete() {
    return this.aldreteService.findAll();
  }
}
