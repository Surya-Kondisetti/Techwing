import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jfsuiux1Component } from './jfsuiux1.component';

describe('Jfsuiux1Component', () => {
  let component: Jfsuiux1Component;
  let fixture: ComponentFixture<Jfsuiux1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Jfsuiux1Component]
    });
    fixture = TestBed.createComponent(Jfsuiux1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
