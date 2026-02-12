import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { PatientRequest } from '../../../core/models/patient.model';
import { NgClass } from "../../../../../node_modules/@angular/common/common_module.d-NEF7UaHr";



@Component({
  selector: 'app-patient',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './patient.component.html',
  styleUrl: './patient.component.css'
})
export class PatientComponent {
  patientForm:FormGroup;
  constructor(private fb:FormBuilder) {
    this.patientForm = this.fb.group({
      numero:new FormControl('', [Validators.required, Validators.minLength(5)]),
      nom:['', Validators.required],
      prenom:['', Validators.required],
      adresse:['', Validators.required],
      telephone:['', Validators.required],
      antecedents:[''],
      allergies:this.fb.group({
        alergie1:[''],
        alergie2:[''],
        alergie3:['']
    }),
  });
}

get f(){
  return this.patientForm.controls;
}

onSubmit(): void {
  if (this.patientForm.valid) {
    const patientData:PatientRequest = this.patientForm.value;
  }
}

}
