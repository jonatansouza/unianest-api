import { Controller, Get, Param } from '@nestjs/common';
import mongoose from 'mongoose';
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
    const dischargeOpts = await this.generalService.findDischarges();
    const surgeons = await this.generalService.findSurgeons();
    return {
      yesOrNots,
      bromages,
      positions,
      dischargeOpts,
      surgeons,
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

  @Get('discharges')
  async getDischarge() {
    return this.generalService.findDischarges();
  }

  @Get('aldrete')
  async aldrete() {
    return this.aldreteService.findAll();
  }

  @Get('surgeons')
  async surgeons() {
    return this.generalService.findSurgeons();
  }

  @Get('cids/:search')
  async cids(@Param('search') search) {
    return mongoose.Types.ObjectId.isValid(search)
      ? this.generalService.findCidById(search)
      : this.generalService.findCids(search);
  }
}
