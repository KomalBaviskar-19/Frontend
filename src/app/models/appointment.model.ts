// export interface Appointment {
//   id?: number;
//   firstName: string;
//   lastName: string;
//   email: string;
//   mobileNumber: string;
//   nic: string;
//   dateOfBirth: string;
//   gender: string;
//   appointmentDate: string;
//   departmentName: string;
//   appointmentTime: string;
//   doctorName: string;
//   address: string;
//   status?: string;
//   createdAt?: string;
//   updatedAt?: string;
// }

// export interface AppointmentDetails {
//   appointment: Appointment;
//   doctor?: any;
//   patient?: any;
//   medicalRecords?: any[];
// } 


export interface Appointment {
  id?: number;
  doctorId: number;
  patientId: number;
  scheduledAt: string; // ISO date-time string
  status?: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
}

export interface AppointmentDetails {
  appointment: Appointment;
  doctor?: any;
  patient?: any;
  medicalRecords?: any[];
}
