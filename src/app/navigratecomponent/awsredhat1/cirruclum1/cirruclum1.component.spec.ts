import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cirruclum1Component } from './cirruclum1.component';

describe('Cirruclum1Component', () => {
  let component: Cirruclum1Component;
  let fixture: ComponentFixture<Cirruclum1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Cirruclum1Component]
    });
    fixture = TestBed.createComponent(Cirruclum1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
