import { BaseDropdown } from 'src/general/entities/base-dropdown.schema';

export class DischargeDto {
  reason: BaseDropdown;
  observations?: string;
  prescription?: string;
  orientation?: string;
  returnOfMedications?: string;
  notApplicable?: boolean;
  isMedicinal?: boolean;
  medicinalReason?: string;
  isMechanical?: boolean;
  mechanicalReason?: string;
  isEarlyAmbulation?: boolean;
  earlyAmbulationReason?: string;
  saveOnPdf: boolean;
}
