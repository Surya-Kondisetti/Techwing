import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Maduiux1Component } from './maduiux1.component';

describe('Maduiux1Component', () => {
  let component: Maduiux1Component;
  let fixture: ComponentFixture<Maduiux1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Maduiux1Component]
    });
    fixture = TestBed.createComponent(Maduiux1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
