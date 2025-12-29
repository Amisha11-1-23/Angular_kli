import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-crossfield',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './crossfield.component.html',
  styleUrl: './crossfield.component.css'
})
export class CrossfieldComponent {
   form = new FormGroup({
    age: new FormControl('', [Validators.required]),
    rooms: new FormControl({ value: '', disabled: true }, [Validators.required])
  });

  isAdult = false;

  constructor() {
    // age change -> rooms enable/disable
    this.form.get('age')?.valueChanges.subscribe(val => {
      const age = Number(val);
      this.isAdult = !Number.isNaN(age) && age >= 18;

      const roomsCtrl = this.form.get('rooms');
      if (!roomsCtrl) return;

      if (this.isAdult) {
        roomsCtrl.enable();
      } else {
        roomsCtrl.disable();
        roomsCtrl.reset(); // clear selection
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    console.log(this.form.getRawValue()); // get values even if disabled
  }

}
