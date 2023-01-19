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
      format: 'A3',
      orientation: 'portrait',
      border: '10mm',
      header: {
        height: '45mm',
        contents: '<div style="text-align: center;">Relatório Unianest</div>',
      },
      footer: {
        height: '28mm',
        contents: {
          first: 'Cover page',
          2: 'Second page', // Any page number is working. 1-based index
          default:
            '<span style="color: #444;">{{page}}</span>/<span>{{pages}}</span>', // fallback value
          last: 'Last Page',
        },
      },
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

    pdf
      .create(document, options)
      .then((res) => {
        console.log(res);
      })
      .catch((error) => {
        console.error(error);
      });
  }
}
