import { Prop } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export class BaseDropdown extends Document {
  @Prop({
    required: true,
    unique: true,
  })
  label: string;
  @Prop({
    required: true,
    unique: true,
  })
  value: number;
  @Prop({
    required: false,
    isRequired: false,
    default: 1,
  })
  order: number;
}
