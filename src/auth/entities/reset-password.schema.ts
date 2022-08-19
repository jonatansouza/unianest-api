import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
export type ResetPasswordDocument = ResetPassword & Document;

@Schema()
export class ResetPassword extends Document {
  @Prop()
  token: string;

  @Prop()
  jwt: string;

  @Prop()
  email: string;
}

export const ResetPasswordSchema = SchemaFactory.createForClass(ResetPassword);
