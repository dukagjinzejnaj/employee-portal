export interface AbsenceFormData {
  type: string;
  startDate: string;
  endDate: string;
}

export interface AbsenceEntry extends AbsenceFormData {
  id: number;
  createdAt: string;
}

export interface FormErrors {
  type?: string;
  startDate?: string;
  endDate?: string;
}