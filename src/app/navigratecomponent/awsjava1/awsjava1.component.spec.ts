import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Awsjava1Component } from './awsjava1.component';

describe('Awsjava1Component', () => {
  let component: Awsjava1Component;
  let fixture: ComponentFixture<Awsjava1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Awsjava1Component]
    });
    fixture = TestBed.createComponent(Awsjava1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
