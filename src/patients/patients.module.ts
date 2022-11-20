import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EncryptService } from 'src/auth/encrypt.service';
import { Patient, PatientSchema } from './entities/Patient.schema';
import { PatientsService } from './patients.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Patient.name, schema: PatientSchema }]),
  ],
  providers: [PatientsService, EncryptService],
  exports: [PatientsService],
})
export class PatientsModule {}
