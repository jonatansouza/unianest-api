import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
export type PatientDocument = Patient & Document;
@Schema()
export class Patient extends Document {
  @Prop({
    required: true,
  })
  name: string;

  @Prop({
    required: true,
    unique: true,
  })
  enroll: string;

  @Prop()
  birthdate: string;

  @Prop()
  height: number;

  @Prop()
  weight: number;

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

  @Prop({
    required: true,
  })
  surgeryName: string;

  @Prop()
  anesthesiaName: string;

  @Prop({
    required: true,
  })
  surgeon: string;

  @Prop()
  anesthetist: string;

  @Prop()
  surgeryDuration: number;
}

export const PatientSchema = SchemaFactory.createForClass(Patient);
