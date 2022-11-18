import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EncryptService } from 'src/auth/encrypt.service';
import { Patient, PatientSchema } from './entities/Patient.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Patient.name, schema: PatientSchema }]),
  ],
  providers: [EncryptService],
})
export class UsersModule {}
