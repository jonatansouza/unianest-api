import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { DischargeOpt } from 'src/general/entities/dischargeOpt';

export type DischargeDocument = Discharge & Document;

@Schema()
export class Discharge extends Document {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'DischargeOpt' })
  reason: DischargeOpt;
  @Prop()
  observations: string;
  @Prop()
  prescription: string;
  @Prop()
  orientation: string;
  @Prop()
  returnOfMedications: string;
  @Prop()
  notApplicable: boolean;
  @Prop()
  isMedicinal: boolean;
  @Prop()
  medicinalReason: string;
  @Prop()
  isMechanical: boolean;
  @Prop()
  mechanicalReason: string;
  @Prop()
  isEarlyAmbulation: boolean;
  @Prop()
  earlyAmbulationReason: string;
  @Prop()
  saveOnPdf: boolean;
}
export const DischargeSchema = SchemaFactory.createForClass(Discharge);
