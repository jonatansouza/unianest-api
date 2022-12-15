import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { BaseDropdown } from './base-dropdown.schema';

export type BromageDocument = Bromage & BaseDropdown;

@Schema()
export class Bromage extends BaseDropdown {}

export const BromageSchema = SchemaFactory.createForClass(Bromage);
