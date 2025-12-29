import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertComponent } from '../reusableComponents/alert/alert.component';
import { ButtonComponent } from '../reusableComponents/button/button.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule,CommonModule,AlertComponent,ButtonComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

   firstName:string='Welcome to angular';
   LastName:string='jangipuria';
   currentDate:Date=new Date();
   inputType:string="radio";
   age:number|undefined;

   name= signal("Amisha");
   showAlert(message:string){
     alert(message);
   }

   changelastname(){
     this.LastName="Parmar";
   }
  }