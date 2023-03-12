import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import { DateTime } from 'luxon';
import { join } from 'path';
import * as pdf from 'pdf-creator-node';
import { Patient } from '../patients/entities/patient.schema';

@Injectable()
export class PdfUnianestService {
  prepareDataForGeneratePdf(patient: Patient) {
    const name = patient.name;
    const admition = patient.createdAt
      ? DateTime.fromJSDate(patient.createdAt).toFormat('dd/MM/yyyy')
      : 'Não informado.';
    const enroll = patient.enroll || 'Não informado.';
    const allergies = patient.allergies || 'Não informado.';
    const birthdate = patient.birthdate
      ? `${
          Math.trunc(
            DateTime.fromFormat(patient.birthdate, 'dd/MM/yyyy').diffNow(
              'years',
            ).years,
          ) * -1
        } anos`
      : 'Não informado.';
    const surgeryName = patient.surgeryName || 'Não informado.';
    const surgeon = patient.surgeon || 'Não informado.';
    const prescription = patient.discharge?.prescription || 'Não informado.';
    const observations = patient.discharge?.observations || 'Não informado.';
    const returnOfMedications =
      patient.discharge?.returnOfMedications || 'Não informado.';
    const dischargeDate = patient.discharge?.createdAt
      ? DateTime.fromJSDate(patient.createdAt).toFormat('dd/MM/yyyy')
      : 'Não informado.';
    const revisionDate = patient.discharge?.revisionDate
      ? DateTime.fromJSDate(patient.discharge.revisionDate).toFormat(
          'dd/MM/yyyy',
        )
      : 'Não informado.';
    const currentDate = DateTime.now().toFormat('dd/MM/yyyy');
    const bitmap = fs.readFileSync(__dirname + '/template/header.png');
    const header = bitmap.toString('base64');
    return {
      name,
      admition,
      enroll,
      allergies,
      birthdate,
      surgeryName,
      surgeon,
      prescription,
      observations,
      returnOfMedications,
      dischargeDate,
      revisionDate,
      currentDate,
      header,
    };
  }

  async generatePdf(patient: Patient) {
    process.stdout.on('error', function (err) {
      if (err.code == 'EPIPE') {
        process.exit(0);
      }
    });
    const filePath = join(__dirname, 'template', 'template.html');
    const html = fs.readFileSync(filePath, 'utf8');
    const options = {
      format: 'A4',
      orientation: 'portrait',
      border: '5mm',
    };
    const document = {
      html,
      data: this.prepareDataForGeneratePdf(patient),
      type: 'stream',
    };

    return await pdf.create(document, options);
  }
}
