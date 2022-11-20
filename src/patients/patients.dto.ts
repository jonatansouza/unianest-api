import { IsNotEmpty } from 'class-validator';

export class PatientDto {
  @IsNotEmpty({
    message: 'O nome não pode ser vazio',
  })
  name: string;

  @IsNotEmpty({
    message: 'O número de prontuário não pode ser vazio',
  })
  enroll: string;
  birthdate: string;
  height: number;
  weight: number;
  asa: string;
  emergency: boolean;
  allergies: string;
  medicines: string;
  comorbidities: string;

  @IsNotEmpty({
    message: 'O nome da cirurgia não pode ser vazio',
  })
  surgeryName: string;
  anesthesiaName: string;

  @IsNotEmpty({
    message: 'O nome do cirurgião não pode ser vazio',
  })
  surgeon: string;
  anesthetist: string;
  surgeryDuration: number;
}
