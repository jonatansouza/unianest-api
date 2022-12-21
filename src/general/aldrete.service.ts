import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ALDRETES } from './aldrete.constants';
import { CreateCategoryDto } from './create-category.dto';
import {
  AldreteScale,
  AldreteScaleDocument
} from './entities/aldrete-scale.schema';

@Injectable()
export class AldreteService {
  constructor(
    @InjectModel(AldreteScale.name)
    private readonly aldreteModel: Model<AldreteScaleDocument>,
  ) {}

  async create(categoryDto: CreateCategoryDto[]): Promise<AldreteScale[]> {
    const p = categoryDto.map((e) => new this.aldreteModel(e));
    return Promise.all(p.map((e) => e.save()));
  }

  async findAll(): Promise<AldreteScale[]> {
    return this.aldreteModel.find({}).exec();
  }

  async createBaseAldrete() {
    if (await this.aldreteModel.count()) {
      return;
    }
    const p = ALDRETES.map((e) => new this.aldreteModel(e));
    return Promise.all(p.map((e) => e.save())).catch();
  }
}
