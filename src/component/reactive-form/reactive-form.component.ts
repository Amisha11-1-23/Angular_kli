import { CommonModule, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.css'
})
export class ReactiveFormComponent {

  employeeForm: FormGroup=new FormGroup({
    firstName:new FormControl('',[Validators.required,Validators.minLength(3)]),
    lastName:new FormControl('',[Validators.required, Validators.minLength(3)]),
    email:new FormControl('', [Validators.required, Validators.email]),
    password:new FormControl('', [Validators.required, Validators.minLength(8)]),
    confirmPassword:new FormControl('', [Validators.required])
  });

  get passwordsNotMatch(): boolean {
    const p = this.employeeForm.get('password')?.value;
    const c = this.employeeForm.get('confirmPassword')?.value;
    return !!p && !!c && p !== c;
  }

 // formValue:any={};
   employees: any[] = [];   
   editIndex: number = -1;   

  onSubmit() {
    if (this.employeeForm.invalid || this.passwordsNotMatch) return;
    console.log(this.employeeForm.value);

     const v: any = this.employeeForm.value;
    //  this.employees.push({
    //   firstName: v.firstName,
    //   lastName: v.lastName,
    //   email: v.email,
    // });

    const rowData = {
      firstName: v.firstName,
      lastName: v.lastName,
      email: v.email,
    };

 
    if (this.editIndex >= 0) {
      this.employees[this.editIndex] = rowData;
      this.editIndex = -1;
    }
    else {
      this.employees.push(rowData);
    }
    this.employeeForm.reset();
  }

  onEdit(i: number) {
    this.editIndex = i;
    const e = this.employees[i];

    this.employeeForm.patchValue({
      firstName: e.firstName,
      lastName: e.lastName,
      email: e.email
    });
  }

  onDelete(i: number) {
    const ok = confirm('Do you want to delete?');
    if (!ok) return;

    this.employees.splice(i, 1);

    // if deleting currently edited row
    if (this.editIndex === i) {
      this.editIndex = -1;
      this.employeeForm.reset();
    } else if (this.editIndex > i) {
      this.editIndex = this.editIndex - 1;
    }
  }
}

