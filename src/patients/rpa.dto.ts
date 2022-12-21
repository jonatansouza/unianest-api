export class RpaDto {
  position: BaseDropdown;
  otherPosition: string;
  bromage: BaseDropdown;
  painLevel: number;
  hasNauseaAndVomit: boolean;
  hasActiveHeating: boolean;
  hasAdditional02: boolean;
  otherProcedures: string;
  respiratoryRate: string;
  heartRate: string;
  bloodPressure: string;
  oximetry: string;
  temperature: string;
  observations: string;
  aldreteScaleValue: number;
  timestamp: Date;
  aldreteScales: AldreteScale[];
}

export interface AldreteScale {
  _id: string;
  label: string;
  value: number;
  category: string;
}

export interface BaseDropdown {
  _id: string;
  label: string;
  value: number;
  order: number;
}
