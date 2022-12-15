import { Controller, Get } from '@nestjs/common';
import { GeneralService } from './general.service';

@Controller('general')
export class GeneralUnianestController {
  constructor(public generalService: GeneralService) {}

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
}
