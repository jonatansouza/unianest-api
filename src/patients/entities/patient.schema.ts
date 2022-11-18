import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
export type PatientDocument = Patient & Document;
@Schema()
export class Patient extends Document {
  @Prop()
  name: string;

  @Prop({
    required: true,
    unique: true,
  })
  enroll: string;

  @Prop()
  birthdate: string;

  @Prop()
  height: string;

  @Prop()
  asa: string;

  @Prop()
  emergency: boolean;

  @Prop()
  allergies: string;

  @Prop()
  medicines: string;

  @Prop()
  comorbidities: string;

  @Prop()
  surgeryName: string;

  @Prop()
  anesthesiaName: string;

  @Prop()
  surgeon: string;

  @Prop()
  anesthetist: string;

  @Prop()
  surgeryDuration: number;
}

export const PatientSchema = SchemaFactory.createForClass(Patient);
