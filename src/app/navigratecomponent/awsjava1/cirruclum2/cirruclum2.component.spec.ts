import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cirruclum2Component } from './cirruclum2.component';

describe('Cirruclum2Component', () => {
  let component: Cirruclum2Component;
  let fixture: ComponentFixture<Cirruclum2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Cirruclum2Component]
    });
    fixture = TestBed.createComponent(Cirruclum2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
