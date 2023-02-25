import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { BaseDropdown } from './base-dropdown.schema';

export type CidDocument = Cid & BaseDropdown;

@Schema()
export class Cid extends BaseDropdown {
  @Prop({
    required: true,
    unique: true,
  })
  code: string;
}

export const CidSchema = SchemaFactory.createForClass(Cid);
