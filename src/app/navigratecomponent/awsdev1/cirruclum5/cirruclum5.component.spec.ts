import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cirruclum5Component } from './cirruclum5.component';

describe('Cirruclum5Component', () => {
  let component: Cirruclum5Component;
  let fixture: ComponentFixture<Cirruclum5Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Cirruclum5Component]
    });
    fixture = TestBed.createComponent(Cirruclum5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
