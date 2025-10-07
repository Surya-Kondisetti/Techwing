import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cirruclum3Component } from './cirruclum3.component';

describe('Cirruclum3Component', () => {
  let component: Cirruclum3Component;
  let fixture: ComponentFixture<Cirruclum3Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Cirruclum3Component]
    });
    fixture = TestBed.createComponent(Cirruclum3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
