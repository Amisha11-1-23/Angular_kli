import { AsyncPipe, DatePipe, JsonPipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval, map, Observable } from 'rxjs';
import { NullpipePipe } from '../nullpipe.pipe';

@Component({
  selector: 'app-pipes',
  standalone: true,
  imports: [UpperCasePipe,LowerCasePipe,DatePipe,JsonPipe,AsyncPipe,NullpipePipe],
  templateUrl: './pipes.component.html',
  styleUrl: './pipes.component.css'
})
export class PipesComponent {

  firstName:string='Amisha';
  todaysDate: Date=new Date();

  time:Observable<Date>=new Observable<Date>;

  employee: any={
    name:'amisha',
    city:'mumbai',
    emoid:'1',
    state:undefined
  }

  constructor(){
    this.time=interval(1000).pipe(map(()=>new Date()));
  }
}
