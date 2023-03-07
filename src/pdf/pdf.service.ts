import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import { join } from 'path';
import * as pdf from 'pdf-creator-node';
import { Patient } from '../patients/entities/patient.schema';

@Injectable()
export class PdfUnianestService {
  generatePdf(patient: Patient) {
    const path = join(__dirname, 'template', 'template.html');
    const html = fs.readFileSync(path, 'utf8');
    const options = {
      format: 'A4',
      orientation: 'portrait',
      border: '10mm',
    };
    const document = {
      html,
      data: {
        patient: {
          ...JSON.parse(JSON.stringify(patient)),
        },
      },
      path: './output.pdf',
      type: '',
    };

    return pdf.create(document, options);
  }
}
