import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Bromage, BromageSchema } from './entities/bromage.schema';
import { Position, PositionSchema } from './entities/position.schema';
import { YesOrNot, YesOrNotSchema } from './entities/yes-or-not.schema';
import { GeneralService } from './general.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: YesOrNot.name, schema: YesOrNotSchema },
      { name: Position.name, schema: PositionSchema },
      { name: Bromage.name, schema: BromageSchema },
    ]),
  ],
  providers: [GeneralService],
  exports: [GeneralService],
})
export class GeneralUnianestModule {}
