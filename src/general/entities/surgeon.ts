import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { BaseDropdown } from './base-dropdown.schema';

export type SurgeonDocument = Surgeon & BaseDropdown;

@Schema()
export class Surgeon extends BaseDropdown {}

export const SurgeonSchema = SchemaFactory.createForClass(Surgeon);
