import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
export type AllowedUserDocument = AllowedUser & Document;

@Schema()
export class AllowedUser extends Document {
  @Prop()
  name: string;

  @Prop({
    required: true,
    unique: true,
  })
  email: string;

  @Prop()
  password: string;

  @Prop({
    required: true,
    unique: true,
  })
  identity: string;
}

export const AllowedUserSchema = SchemaFactory.createForClass(AllowedUser);
