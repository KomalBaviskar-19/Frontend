// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { DoctorService } from '../../services/doctor.service';
// import { Doctor } from '../../models/doctor.model';

// @Component({
//   selector: 'app-doctor',
//   templateUrl: './doctor.component.html',
//   styleUrls: ['./doctor.component.css']
// })
// export class DoctorComponent implements OnInit {
//   doctorForm: FormGroup;
//   doctors: Doctor[] = [];
//   isEditing = false;
//   selectedDoctorId: number | null = null;
//   searchId: string = '';
//   loading = false;
//   showPassword = false;
//   showConfirmPassword = false;

//   roles = ['Doctor', 'Nurse', 'Specialist', 'Surgeon', 'Consultant'];
//   genders = ['Male', 'Female', 'Other'];
//   availabilityStatus = ['Available', 'Unavailable', 'On Leave', 'Emergency'];

//   constructor(
//     private fb: FormBuilder,
//     private doctorService: DoctorService
//   ) {
//     this.doctorForm = this.fb.group({
//       firstName: ['', [Validators.required, Validators.minLength(2)]],
//       lastName: ['', [Validators.required, Validators.minLength(2)]],
//       role: ['', Validators.required],
//       gender: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       mobileNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
//       address: ['', [Validators.required, Validators.minLength(10)]],
//       nic: ['', [Validators.required, Validators.pattern('^[0-9]{9}[VX]$')]],
//       dateOfBirth: ['', Validators.required],
//       password: ['', [Validators.required, Validators.minLength(6)]],
//       confirmPassword: ['', [Validators.required]],
//       consultancyCharge: [0, [Validators.required, Validators.min(0)]],
//       education: ['', Validators.required],
//       availability: ['Available', Validators.required]
//     }, { validators: this.passwordMatchValidator });
//   }

//   ngOnInit(): void {
//     this.loadDoctors();
//   }

//   passwordMatchValidator(form: FormGroup) {
//     const password = form.get('password');
//     const confirmPassword = form.get('confirmPassword');
    
//     if (password && confirmPassword && password.value !== confirmPassword.value) {
//       confirmPassword.setErrors({ passwordMismatch: true });
//       return { passwordMismatch: true };
//     }
    
//     return null;
//   }

//   loadDoctors(): void {
//     this.loading = true;
//     this.doctorService.list(0, 10).subscribe(
//       (data) => {
//         this.doctors = data.content || [];
//         this.loading = false;
//       },
//       (error) => {
//         console.error('Error loading doctors:', error);
//         this.loading = false;
//       }
//     );
//   }

//   searchDoctor(): void {
//     if (this.searchId.trim()) {
//       const id = parseInt(this.searchId);
//       this.doctorService.get(id).subscribe(
//         (doctor) => {
//           this.populateForm(doctor);
//           this.isEditing = true;
//           this.selectedDoctorId = doctor.id || null;
//         },
//         (error) => {
//           console.error('Error searching doctor:', error);
//           alert('Doctor not found');
//         }
//       );
//     }
//   }

//   populateForm(doctor: Doctor): void {
//     this.doctorForm.patchValue({
//       firstName: doctor.firstName,
//       lastName: doctor.lastName,
//       role: doctor.role,
//       gender: doctor.gender,
//       email: doctor.email,
//       mobileNumber: doctor.mobileNumber,
//       address: doctor.address,
//       nic: doctor.nic,
//       dateOfBirth: doctor.dateOfBirth,
//       password: '',
//       confirmPassword: '',
//       consultancyCharge: doctor.consultancyCharge || 0,
//       education: doctor.education || '',
//       availability: doctor.availability || 'Available'
//     });
//   }

//   onSubmit(): void {
//     if (this.doctorForm.valid) {
//       const doctorData = this.doctorForm.value;
      
//       if (this.isEditing && this.selectedDoctorId) {
//         this.doctorService.update(this.selectedDoctorId, doctorData).subscribe(
//           (response) => {
//             alert('Doctor updated successfully');
//             this.resetForm();
//             this.loadDoctors();
//           },
//           (error) => {
//             console.error('Error updating doctor:', error);
//             alert('Error updating doctor');
//           }
//         );
//       } else {
//         this.doctorService.addDoctor(doctorData).subscribe(
//           (response) => {
//             alert('Doctor registered successfully');
//             this.resetForm();
//             this.loadDoctors();
//           },
//           (error) => {
//             console.error('Error registering doctor:', error);
//             alert('Error registering doctor');
//           }
//         );
//       }
//     } else {
//       this.markFormGroupTouched();
//     }
//   }

//   editDoctor(doctor: Doctor): void {
//     this.populateForm(doctor);
//     this.isEditing = true;
//     this.selectedDoctorId = doctor.id || null;
//   }

//   deleteDoctor(id: number): void {
//     if (confirm('Are you sure you want to delete this doctor?')) {
//       this.doctorService.delete(id).subscribe(
//         (response) => {
//           alert('Doctor deleted successfully');
//           this.loadDoctors();
//         },
//         (error) => {
//           console.error('Error deleting doctor:', error);
//           alert('Error deleting doctor');
//         }
//       );
//     }
//   }

//   resetForm(): void {
//     this.doctorForm.reset({
//       availability: 'Available'
//     });
//     this.isEditing = false;
//     this.selectedDoctorId = null;
//     this.searchId = '';
//     this.showPassword = false;
//     this.showConfirmPassword = false;
//   }

//   generateReport(): void {
//     alert('Report generation feature will be implemented');
//   }

//   togglePasswordVisibility(): void {
//     this.showPassword = !this.showPassword;
//   }

//   toggleConfirmPasswordVisibility(): void {
//     this.showConfirmPassword = !this.showConfirmPassword;
//   }

//   markFormGroupTouched(): void {
//     Object.keys(this.doctorForm.controls).forEach(key => {
//       const control = this.doctorForm.get(key);
//       control?.markAsTouched();
//     });
//   }

//   getErrorMessage(controlName: string): string {
//     const control = this.doctorForm.get(controlName);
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
//       if (control.errors['min']) {
//         return `${controlName} must be greater than ${control.errors['min'].min}`;
//       }
//       if (control.errors['pattern']) {
//         if (controlName === 'mobileNumber') {
//           return 'Please enter a valid 10-digit mobile number';
//         }
//         if (controlName === 'nic') {
//           return 'Please enter a valid NIC number (9 digits followed by V or X)';
//         }
//       }
//       if (control.errors['passwordMismatch']) {
//         return 'Passwords do not match';
//       }
//     }
//     return '';
//   }
// } 



import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Doctor, AvailabilityStatus } from '../../models/doctor.model';
import { DoctorService } from '../../services/doctor.service';

@Component({
  selector: 'app-doctor',
  templateUrl: './doctor.component.html',
  styleUrls: ['./doctor.component.css']
})
export class DoctorComponent implements OnInit {
  doctorForm: FormGroup;
  doctors: Doctor[] = [];
  selectedDoctorId: number | null = null;
  loading = false;
  searchId: string = '';

  availabilityStatusOptions: AvailabilityStatus[] = ['AVAILABLE', 'UNAVAILABLE'];

  constructor(private fb: FormBuilder, private doctorService: DoctorService) {
    this.doctorForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      specialization: ['', Validators.required],
      experience: [0, [Validators.required, Validators.min(0)]],
      contactNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      availabilityStatus: ['Available', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.loading = true;
    this.doctorService.list(0, 10).subscribe(
      data => {
        this.doctors = data.content || [];
        this.loading = false;
      },
      error => {
        console.error(error);
        this.loading = false;
      }
    );
  }

  searchDoctor(): void {
    if (this.searchId.trim()) {
      const id = parseInt(this.searchId);
      this.doctorService.get(id).subscribe(
        doctor => {
          this.populateForm(doctor);
          this.selectedDoctorId = doctor.id || null;
        },
        error => alert('Doctor not found')
      );
    }
  }

  populateForm(doctor: Doctor): void {
    this.doctorForm.patchValue({
      name: doctor.name,
      specialization: doctor.specialization,
      experience: doctor.experience,
      contactNumber: doctor.contactNumber,
      availabilityStatus: doctor.availabilityStatus || 'Available'
    });
  }

  onSubmit(): void {
    if (this.doctorForm.valid) {
      const doctorData = this.doctorForm.value as Doctor;

      if (this.selectedDoctorId) {
        this.doctorService.update(this.selectedDoctorId, doctorData).subscribe(
          () => {
            alert('Doctor updated successfully');
            this.resetForm();
            this.loadDoctors();
          },
          error => console.error(error)
        );
      } else {
        this.doctorService.addDoctor(doctorData).subscribe(
          () => {
            alert('Doctor added successfully');
            this.resetForm();
            this.loadDoctors();
          },
          error => console.error(error)
        );
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  editDoctor(doctor: Doctor): void {
    this.populateForm(doctor);
    this.selectedDoctorId = doctor.id || null;
  }

  deleteDoctor(id: number): void {
    if (confirm('Are you sure you want to delete this doctor?')) {
      this.doctorService.delete(id).subscribe(() => {
        alert('Doctor deleted successfully');
        this.loadDoctors();
      });
    }
  }

  resetForm(): void {
    this.doctorForm.reset({ availabilityStatus: 'Available' });
    this.selectedDoctorId = null;
    this.searchId = '';
  }

  markFormGroupTouched(): void {
    Object.values(this.doctorForm.controls).forEach(control => control.markAsTouched());
  }
}
