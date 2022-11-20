import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EncryptService } from 'src/auth/encrypt.service';
import { Patient, PatientDocument } from './entities/patient.schema';
import { PatientDto } from './patients.dto';

@Injectable()
export class PatientsService {
  constructor(
    @InjectModel(Patient.name)
    private readonly patientModel: Model<PatientDocument>,
    private encryptService: EncryptService,
  ) {}

  async findAll(): Promise<Patient[]> {
    return this.patientModel.find().exec();
  }

  async findByName(name: string): Promise<Patient> {
    return this.patientModel
      .findOne({
        name,
      })
      .exec();
  }

  async findById(id: string): Promise<Patient> {
    return this.patientModel.findById(id).exec();
  }

  async findByEnroll(enroll: string): Promise<Patient> {
    return this.patientModel
      .findOne({
        enroll,
      })
      .exec();
  }

  async createPatient(patientDto: PatientDto): Promise<Patient> {
    const created = new this.patientModel(patientDto);
    return created.save();
  }
}
