import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CID_LIST } from './cids';
import { Bromage, BromageDocument } from './entities/bromage.schema';
import { Cid, CidDocument } from './entities/cid.schema';
import { DischargeOpt, DischargeOptDocument } from './entities/dischargeOpt';
import { Position, PositionDocument } from './entities/position.schema';
import { Surgeon, SurgeonDocument } from './entities/surgeon';
import { YesOrNot, YesOrNotDocument } from './entities/yes-or-not.schema';
import { GENERAL_OPTIONS } from './general.constants';
@Injectable()
export class GeneralService {
  constructor(
    @InjectModel(YesOrNot.name)
    private readonly yesOrNot: Model<YesOrNotDocument>,
    @InjectModel(Bromage.name)
    private readonly bromage: Model<BromageDocument>,
    @InjectModel(Position.name)
    private readonly position: Model<PositionDocument>,
    @InjectModel(DischargeOpt.name)
    private readonly discharge: Model<DischargeOptDocument>,
    @InjectModel(Surgeon.name)
    private readonly surgeon: Model<SurgeonDocument>,
    @InjectModel(Cid.name)
    private readonly cid: Model<CidDocument>,
  ) {}

  createOptions() {
    this.createBromages();
    this.createYesOrNots();
    this.createPositions();
    this.createDischarges();
    this.createSurgeons();
  }

  async findYesOrNot(): Promise<YesOrNot[]> {
    return this.yesOrNot.find({}).exec();
  }

  async createYesOrNots() {
    if (await this.yesOrNot.count()) {
      return;
    }
    const p = GENERAL_OPTIONS.yesOrNot.map((e) => new this.yesOrNot(e));
    return Promise.all(p.map((e) => e.save())).catch();
  }

  async findPositions(): Promise<Position[]> {
    return this.position.find({}).exec();
  }

  async createPositions() {
    if (await this.position.count()) {
      return;
    }
    const p = GENERAL_OPTIONS.positions.map((e) => new this.position(e));
    return Promise.all(p.map((e) => e.save())).catch();
  }

  async findBromages(): Promise<Bromage[]> {
    return this.bromage.find({}).exec();
  }

  async createBromages() {
    if (await this.bromage.count()) {
      return;
    }
    const p = GENERAL_OPTIONS.bromage.map((e) => new this.bromage(e));
    return Promise.all(p.map((e) => e.save())).catch();
  }

  async findDischarges(): Promise<DischargeOpt[]> {
    return this.discharge.find({}).exec();
  }

  async createDischarges() {
    if (await this.discharge.count()) {
      return;
    }
    const p = GENERAL_OPTIONS.discharges.map((e) => new this.discharge(e));
    return Promise.all(p.map((e) => e.save())).catch();
  }

  async findSurgeons(): Promise<Surgeon[]> {
    return this.surgeon.find({}).exec();
  }

  async createSurgeons() {
    if (await this.surgeon.count()) {
      return;
    }
    const p = GENERAL_OPTIONS.surgeons.map((e) => new this.surgeon(e));
    return Promise.all(p.map((e) => e.save())).catch();
  }

  async createCids() {
    if (await this.cid.count()) {
      return;
    }
    const p = CID_LIST.map((e) => new this.cid(e));
    return Promise.all(p.map((e) => e.save())).catch(console.log);
  }

  async findCids(search: string): Promise<Cid[]> {
    if (!search?.trim()) {
      return Promise.resolve([]);
    }

    const $regex = search.trim();
    const $options = '-i';
    return this.cid
      .find({
        $or: [
          {
            code: { $regex, $options },
          },
          {
            label: { $regex, $options },
          },
        ],
      })
      .limit(20)
      .exec();
  }

  async findCidById(search: string): Promise<Cid[]> {
    if (!search?.trim()) {
      return Promise.resolve([]);
    }

    const id = search.trim();
    return this.cid
      .find({
        _id: id,
      })
      .exec();
  }
}
