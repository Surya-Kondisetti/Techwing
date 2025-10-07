import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cirruclum4Component } from './cirruclum4.component';

describe('Cirruclum4Component', () => {
  let component: Cirruclum4Component;
  let fixture: ComponentFixture<Cirruclum4Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Cirruclum4Component]
    });
    fixture = TestBed.createComponent(Cirruclum4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
