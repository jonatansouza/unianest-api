import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
export type AllowedUserDocument = AllowedUser & Document;

@Schema()
export class AllowedUser extends Document {
  @Prop()
  name: string;

  @Prop()
  email: string;

  @Prop()
  password: string;

  @Prop()
  identity: string;
}

export const AllowedUserSchema = SchemaFactory.createForClass(AllowedUser);
