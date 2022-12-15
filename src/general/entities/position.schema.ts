import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { BaseDropdown } from './base-dropdown.schema';

export type PositionDocument = Position & BaseDropdown;

@Schema()
export class Position extends BaseDropdown {}

export const PositionSchema = SchemaFactory.createForClass(Position);
