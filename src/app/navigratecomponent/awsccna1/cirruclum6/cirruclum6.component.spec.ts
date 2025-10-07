import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cirruclum6Component } from './cirruclum6.component';

describe('Cirruclum6Component', () => {
  let component: Cirruclum6Component;
  let fixture: ComponentFixture<Cirruclum6Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Cirruclum6Component]
    });
    fixture = TestBed.createComponent(Cirruclum6Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
