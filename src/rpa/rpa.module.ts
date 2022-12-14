import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AldreteService } from './aldrete.service';
import {
  AldreteScale,
  AldreteScaleSchema
} from './entities/aldrete-scale.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AldreteScale.name, schema: AldreteScaleSchema },
    ]),
  ],
  providers: [AldreteService],
  exports: [AldreteService],
})
export class RpaModule {}
