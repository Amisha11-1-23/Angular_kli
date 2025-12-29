import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrossfieldComponent } from './crossfield.component';

describe('CrossfieldComponent', () => {
  let component: CrossfieldComponent;
  let fixture: ComponentFixture<CrossfieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrossfieldComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrossfieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
