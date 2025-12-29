import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-class',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './class.component.html',
  styleUrl: './class.component.css'
})
export class ClassComponent {

  bgColor1:string='';
  bgColor2:boolean=false;
  bgColor3:boolean=false;

  employeeList: any[]=[
    {empId:1,name:'Amisha',city:'surat',isVisble:true, salary:5000},
    {empId:2,name:'Sujit',city:'Baroda',isVisble:false,salary:100000},
    {empId:3,name:'Vicky',city:'Vangni',isVisble:true,salary:7000},
    {empId:4,name:'Akshay',city:'Kalyan',isVisble:false,salary:15000}

  ];

  addRed(){
    this.bgColor1='bg-danger';
  }

  addBlue(){
    this.bgColor1='bg-primary'
  }

  toggle(){
    this.bgColor3=!this.bgColor3;
  }
}
