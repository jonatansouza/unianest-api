import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AldreteService } from './aldrete.service';
import {
  AldreteScale,
  AldreteScaleSchema
} from './entities/aldrete-scale.schema';
import { Bromage, BromageSchema } from './entities/bromage.schema';
import { Cid, CidSchema } from './entities/cid.schema';
import { DischargeOpt, DischargeOptSchema } from './entities/dischargeOpt';
import { Position, PositionSchema } from './entities/position.schema';
import { Surgeon, SurgeonSchema } from './entities/surgeon';
import { YesOrNot, YesOrNotSchema } from './entities/yes-or-not.schema';
import { GeneralService } from './general.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: YesOrNot.name, schema: YesOrNotSchema },
      { name: Position.name, schema: PositionSchema },
      { name: Bromage.name, schema: BromageSchema },
      { name: AldreteScale.name, schema: AldreteScaleSchema },
      { name: DischargeOpt.name, schema: DischargeOptSchema },
      { name: Surgeon.name, schema: SurgeonSchema },
      { name: Cid.name, schema: CidSchema },
    ]),
  ],
  providers: [GeneralService, AldreteService],
  exports: [GeneralService, AldreteService],
})
export class GeneralUnianestModule {}
