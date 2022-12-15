import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { BaseDropdown } from './base-dropdown.schema';

export type YesOrNotDocument = YesOrNot & BaseDropdown;

@Schema()
export class YesOrNot extends BaseDropdown {}

export const YesOrNotSchema = SchemaFactory.createForClass(YesOrNot);
