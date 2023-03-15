import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { Cid } from 'src/general/entities/cid.schema';
import { Surgeon } from 'src/general/entities/surgeon';
import { Discharge } from './discharge.schema';
import { Rpa } from './rpa.schema';
export type PatientDocument = Patient & Document;
@Schema({
  timestamps: true,
})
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

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Surgeon' })
  surgeon: Surgeon;

  @Prop()
  anesthetist: string;

  @Prop()
  surgeryDuration: number;

  @Prop()
  hasAlert: boolean;

  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Rpa' }],
  })
  rpas: Rpa[];

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Discharge' })
  discharge: Discharge;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Cid' })
  cid: Cid;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const PatientSchema = SchemaFactory.createForClass(Patient);
