enum Gender {
  MALE,
  FEMALE,
}

export interface PatientFormData {
  id?: string;
  first_name: string;
  last_name: string;
  email: string;

  phone: string;

  gender: "" | Gender;

  date_of_birth: string;

  marital_status: string;

  address: string;

  emergency_contact_name: string;

  emergency_contact_number: string;

  relation: string;

  blood_group: string;

  allergies: string;

  medical_conditions: string;

  medical_history: string;

  insurance_provider: string;

  insurance_number: string;

  privacy_consent: boolean;

  service_consent: boolean;

  medical_consent: boolean;
}
