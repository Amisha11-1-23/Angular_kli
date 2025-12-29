import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-templet-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './templet-form.component.html',
  styleUrl: './templet-form.component.css'
})
export class TempletFormComponent {

  employeeObj: any={
    firstName:'',
    lastName:'',
    userName:'',
    password:'',
    confirmPassword:'',
    city:'',
    state:'',
    zipCode:'',
    isAccept:''
  }
  formValue: any;

  onSubmit(){
    this.formValue=this.employeeObj;
  }
  
  reset(){
    this.employeeObj={
    firstName:'',
    lastName:'',
    userName:'',
    password:'',
    confirmPassword:'',
    city:'',
    state:'',
    zipcode:'',
    isAccept:false
  }
  }
}
