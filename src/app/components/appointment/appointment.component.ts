// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { AppointmentService } from '../../services/appointment.service';
// import { Appointment } from '../../models/appointment.model';

// @Component({
//   selector: 'app-appointment',
//   templateUrl: './appointment.component.html',
//   styleUrls: ['./appointment.component.css']
// })
// export class AppointmentComponent implements OnInit {
//   appointmentForm: FormGroup;
//   appointments: Appointment[] = [];
//   isEditing = false;
//   selectedAppointmentId: number | null = null;
//   searchId: string = '';
//   loading = false;

//   departments = [
//     'Cardiology',
//     'Neurology',
//     'Orthopedics',
//     'Pediatrics',
//     'Dermatology',
//     'Oncology',
//     'Emergency Medicine',
//     'General Medicine'
//   ];

//   doctors = [
//     'Dr. John Smith',
//     'Dr. Sarah Johnson',
//     'Dr. Michael Brown',
//     'Dr. Emily Davis',
//     'Dr. David Wilson',
//     'Dr. Lisa Anderson'
//   ];

//   genders = ['Male', 'Female', 'Other'];

//   constructor(
//     private fb: FormBuilder,
//     private appointmentService: AppointmentService
//   ) {
//     this.appointmentForm = this.fb.group({
//       firstName: ['', [Validators.required, Validators.minLength(2)]],
//       lastName: ['', [Validators.required, Validators.minLength(2)]],
//       email: ['', [Validators.required, Validators.email]],
//       mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
//       nic: ['', [Validators.required, Validators.pattern('^[0-9]{9}[VX]$')]],
//       dateOfBirth: ['', Validators.required],
//       gender: ['', Validators.required],
//       appointmentDate: ['', Validators.required],
//       departmentName: ['', Validators.required],
//       appointmentTime: ['', Validators.required],
//       doctorName: ['', Validators.required],
//       address: ['', [Validators.required, Validators.minLength(10)]]
//     });
//   }

//   ngOnInit(): void {
//     this.loadAppointments();
//   }

//   loadAppointments(): void {
//     this.loading = true;
//     this.appointmentService.list(0, 10).subscribe(
//       (data) => {
//         this.appointments = data.content || [];
//         this.loading = false;
//       },
//       (error) => {
//         console.error('Error loading appointments:', error);
//         this.loading = false;
//       }
//     );
//   }

//   searchAppointment(): void {
//     if (this.searchId.trim()) {
//       const id = parseInt(this.searchId);
//       this.appointmentService.get(id).subscribe(
//         (appointment) => {
//           this.populateForm(appointment);
//           this.isEditing = true;
//           this.selectedAppointmentId = appointment.id || null;
//         },
//         (error) => {
//           console.error('Error searching appointment:', error);
//           alert('Appointment not found');
//         }
//       );
//     }
//   }

//   populateForm(appointment: Appointment): void {
//     this.appointmentForm.patchValue({
//       firstName: appointment.firstName,
//       lastName: appointment.lastName,
//       email: appointment.email,
//       mobileNumber: appointment.mobileNumber,
//       nic: appointment.nic,
//       dateOfBirth: appointment.dateOfBirth,
//       gender: appointment.gender,
//       appointmentDate: appointment.appointmentDate,
//       departmentName: appointment.departmentName,
//       appointmentTime: appointment.appointmentTime,
//       doctorName: appointment.doctorName,
//       address: appointment.address
//     });
//   }

//   onSubmit(): void {
//     if (this.appointmentForm.valid) {
//       const appointmentData = this.appointmentForm.value;
      
//       if (this.isEditing && this.selectedAppointmentId) {
//         this.appointmentService.update(this.selectedAppointmentId, appointmentData).subscribe(
//           (response) => {
//             alert('Appointment updated successfully');
//             this.resetForm();
//             this.loadAppointments();
//           },
//           (error) => {
//             console.error('Error updating appointment:', error);
//             alert('Error updating appointment');
//           }
//         );
//       } else {
//         this.appointmentService.create(appointmentData).subscribe(
//           (response) => {
//             alert('Appointment created successfully');
//             this.resetForm();
//             this.loadAppointments();
//           },
//           (error) => {
//             console.error('Error creating appointment:', error);
//             alert('Error creating appointment');
//           }
//         );
//       }
//     } else {
//       this.markFormGroupTouched();
//     }
//   }

//   editAppointment(appointment: Appointment): void {
//     this.populateForm(appointment);
//     this.isEditing = true;
//     this.selectedAppointmentId = appointment.id || null;
//   }

//   deleteAppointment(id: number): void {
//     if (confirm('Are you sure you want to delete this appointment?')) {
//       this.appointmentService.delete(id).subscribe(
//         (response) => {
//           alert('Appointment deleted successfully');
//           this.loadAppointments();
//         },
//         (error) => {
//           console.error('Error deleting appointment:', error);
//           alert('Error deleting appointment');
//         }
//       );
//     }
//   }

//   resetForm(): void {
//     this.appointmentForm.reset();
//     this.isEditing = false;
//     this.selectedAppointmentId = null;
//     this.searchId = '';
//   }

//   generateReport(): void {
//     alert('Report generation feature will be implemented');
//   }

//   markFormGroupTouched(): void {
//     Object.keys(this.appointmentForm.controls).forEach(key => {
//       const control = this.appointmentForm.get(key);
//       control?.markAsTouched();
//     });
//   }

//   getErrorMessage(controlName: string): string {
//     const control = this.appointmentForm.get(controlName);
//     if (control?.errors) {
//       if (control.errors['required']) {
//         return `${controlName} is required`;
//       }
//       if (control.errors['email']) {
//         return 'Please enter a valid email address';
//       }
//       if (control.errors['minlength']) {
//         return `${controlName} must be at least ${control.errors['minlength'].requiredLength} characters`;
//       }
//       if (control.errors['pattern']) {
//         if (controlName === 'mobileNumber') {
//           return 'Please enter a valid 10-digit mobile number';
//         }
//         if (controlName === 'nic') {
//           return 'Please enter a valid NIC number (9 digits followed by V or X)';
//         }
//       }
//     }
//     return '';
//   }
// } 


import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppointmentService } from '../../services/appointment.service';
import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {
  appointmentForm: FormGroup;
  appointments: Appointment[] = [];
  isEditing = false;
  selectedAppointmentId: number | null = null;
  loading = false;

  statuses = ['SCHEDULED', 'COMPLETED', 'CANCELLED'];

  constructor(
    private fb: FormBuilder,
    private appointmentService: AppointmentService
  ) {
    this.appointmentForm = this.fb.group({
      doctorId: ['', Validators.required],
      patientId: ['', Validators.required],
      scheduledAt: ['', Validators.required],
      status: ['SCHEDULED', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.loading = true;
    this.appointmentService.list(0, 10).subscribe(
      (data) => {
        this.appointments = data.content || [];
        this.loading = false;
      },
      (error) => {
        console.error('Error loading appointments:', error);
        this.loading = false;
      }
    );
  }

  onSubmit(): void {
    if (this.appointmentForm.valid) {
      const appointmentData: Appointment = this.appointmentForm.value;

      if (this.isEditing && this.selectedAppointmentId) {
        this.appointmentService.update(this.selectedAppointmentId, appointmentData).subscribe(
          () => {
            alert('Appointment updated successfully');
            this.resetForm();
            this.loadAppointments();
          },
          (error) => {
            console.error('Error updating appointment:', error);
            alert('Error updating appointment');
          }
        );
      } else {
        this.appointmentService.create(appointmentData).subscribe(
          () => {
            alert('Appointment created successfully');
            this.resetForm();
            this.loadAppointments();
          },
          (error) => {
            console.error('Error creating appointment:', error);
            alert('Error creating appointment');
          }
        );
      }
    }
  }

  editAppointment(appointment: Appointment): void {
    this.appointmentForm.patchValue({
      doctorId: appointment.doctorId,
      patientId: appointment.patientId,
      scheduledAt: appointment.scheduledAt,
      status: appointment.status || 'SCHEDULED'
    });
    this.isEditing = true;
    this.selectedAppointmentId = appointment.id || null;
  }

  deleteAppointment(id: number): void {
    if (confirm('Are you sure you want to delete this appointment?')) {
      this.appointmentService.delete(id).subscribe(
        () => {
          alert('Appointment deleted successfully');
          this.loadAppointments();
        },
        (error) => {
          console.error('Error deleting appointment:', error);
          alert('Error deleting appointment');
        }
      );
    }
  }

  resetForm(): void {
    this.appointmentForm.reset({ status: 'SCHEDULED' });
    this.isEditing = false;
    this.selectedAppointmentId = null;
  }
}
