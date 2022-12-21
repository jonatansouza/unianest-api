import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
export type AldreteScaleDocument = AldreteScale & Document;

export interface BaseAldreteScale {
  name: string;
  value: string;
}

@Schema()
export class AldreteScale extends Document {
  @Prop({
    required: true,
  })
  category: string;
  @Prop({
    required: true,
    unique: true,
  })
  label: string;
  @Prop({
    required: true,
  })
  value: number;
}

export const AldreteScaleSchema = SchemaFactory.createForClass(AldreteScale);
