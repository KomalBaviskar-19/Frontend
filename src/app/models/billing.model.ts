// export interface BillingRecord {
//   id?: number;
//   patientId: number;
//   doctorId: number;
//   appointmentId?: number;
//   amount: number;
//   description: string;
//   status: 'PENDING' | 'PAID' | 'CANCELLED';
//   paymentDate?: string;
//   createdAt?: string;
//   updatedAt?: string;
// } 

export interface BillingRecord {
  id?: number;
  patientId: number;
  appointmentId: number;
  amount: number;
  status: 'PENDING' | 'PAID' | 'FAILED';
  issuedOn?: string;
}
