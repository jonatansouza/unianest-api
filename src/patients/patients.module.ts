import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EncryptService } from 'src/auth/encrypt.service';
import { Patient, PatientSchema } from './entities/patient.schema';
import { Rpa, RpaSchema } from './entities/rpa.schema';
import { PatientsService } from './patients.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Patient.name, schema: PatientSchema },
      { name: Rpa.name, schema: RpaSchema },
    ]),
  ],
  providers: [PatientsService, EncryptService],
  exports: [PatientsService],
})
export class PatientsModule {}
