import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './control-flow.component.html',
  styleUrl: './control-flow.component.css'
})
export class ControlFlowComponent {
    isVisible1:boolean=true;
    selectedCity:string='';

    dayNumber:string='';
    dayName:string='';

    
  employeeList: any[]=[
    {empId:1,name:'Amisha',city:'surat',isVisble:true},
    {empId:2,name:'Sujit',city:'Baroda',isVisble:false},
    {empId:3,name:'Vicky',city:'Vangni',isVisble:true},
    {empId:4,name:'Akshay',city:'Kalyan',isVisble:false},

  ];
}
