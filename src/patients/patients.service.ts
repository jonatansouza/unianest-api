import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { ErrorControllerHelper } from 'src/utils/error-controller.helper';
import { DischargeDto } from './discharge.dto';
import { Discharge, DischargeDocument } from './entities/discharge.schema';
import { Patient, PatientDocument } from './entities/patient.schema';
import { Rpa, RpaDocument } from './entities/rpa.schema';
import { PatientDto } from './patients.dto';
import { RpaDto } from './rpa.dto';

@Injectable()
export class PatientsService {
  constructor(
    @InjectModel(Patient.name)
    private readonly patientModel: Model<PatientDocument>,
    @InjectModel(Rpa.name)
    private readonly rpaModel: Model<RpaDocument>,
    @InjectModel(Discharge.name)
    private readonly dischargeModel: Model<DischargeDocument>,
  ) {}

  async findAll(): Promise<Patient[]> {
    return this.patientModel.find().exec();
  }

  async findAllSortedByDate(): Promise<Patient[]> {
    const patients = await this.findAll();
    patients.sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return patients;
  }

  async findByName(name: string): Promise<Patient> {
    return this.patientModel
      .findOne({
        name,
      })
      .exec();
  }

  async findById(id: string): Promise<Patient> {
    return this.patientModel
      .findById(id)
      .populate('rpas')
      .populate('discharge')
      .exec();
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

  async AddRpa(id: string, rpaDto: RpaDto) {
    if (!mongoose.isObjectIdOrHexString(id)) {
      return ErrorControllerHelper.createWithMessage(
        'Identificador inválido para paciente',
      );
    }
    const patient = await this.findById(id);
    if (!patient) {
      return ErrorControllerHelper.createWithMessage(
        'Não existe paciente com este identificador',
      );
    }

    const rpa = new this.rpaModel(rpaDto);
    await rpa.save();
    patient.rpas.push(rpa);
    await this.patientModel.updateOne(
      {
        _id: patient._id,
      },
      patient,
    );
    return await this.findById(id);
  }

  async AddDischarge(id: string, dischargeDto: DischargeDto) {
    if (!mongoose.isObjectIdOrHexString(id)) {
      return ErrorControllerHelper.createWithMessage(
        'Identificador inválido para paciente',
      );
    }
    const patient = await this.findById(id);
    if (!patient) {
      return ErrorControllerHelper.createWithMessage(
        'Não existe paciente com este identificador',
      );
    }

    const discharge = new this.dischargeModel(dischargeDto);
    await discharge.save();
    patient.discharge = discharge;
    await this.patientModel.updateOne(
      {
        _id: patient._id,
      },
      patient,
    );
    return await this.findById(id);
  }

  async updateHasAlert(id, hasAlert) {
    if (!mongoose.isObjectIdOrHexString(id)) {
      return ErrorControllerHelper.createWithMessage(
        'Identificador inválido para paciente',
      );
    }
    const patient = await this.findById(id);
    if (!patient) {
      return ErrorControllerHelper.createWithMessage(
        'Não existe paciente com este identificador',
      );
    }
    if (patient.hasAlert === hasAlert) {
      return ErrorControllerHelper.createWithMessage(
        'Não há nada para atualizar',
      );
    }
    patient.hasAlert = hasAlert;
    await this.patientModel.updateOne(
      {
        _id: patient._id,
      },
      patient,
    );
    return await this.findById(id);
  }
}
