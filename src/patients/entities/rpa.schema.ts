import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { AldreteScale } from 'src/general/entities/aldrete-scale.schema';
import { Bromage } from 'src/general/entities/bromage.schema';
import { Position } from 'src/general/entities/position.schema';

export type RpaDocument = Rpa & Document;

@Schema({
  timestamps: true,
})
export class Rpa extends Document {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Position' })
  position: Position;

  @Prop()
  otherPosition: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Bromage' })
  bromage: Bromage;

  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'AldreteScale' }],
  })
  aldreteScales: AldreteScale[];

  @Prop()
  aldreteScaleValue: string;

  @Prop()
  painLevel: string;

  @Prop()
  hasNauseaAndVomit: boolean;

  @Prop()
  hasActiveHeating: boolean;

  @Prop()
  hasAdditional02: boolean;

  @Prop()
  otherProcedures: string;

  @Prop()
  respiratoryRate: string;

  @Prop()
  heartRate: string;

  @Prop()
  bloodPressure: string;

  @Prop()
  oximetry: string;

  @Prop()
  temperature: string;

  @Prop()
  observations: string;

  @Prop({
    type: Date,
    default: Date.now,
  })
  timestamp: Date;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}
export const RpaSchema = SchemaFactory.createForClass(Rpa);
