import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { BaseDropdown } from './base-dropdown.schema';

export type DischargeOptDocument = DischargeOpt & BaseDropdown;

@Schema()
export class DischargeOpt extends BaseDropdown {}

export const DischargeOptSchema = SchemaFactory.createForClass(DischargeOpt);
