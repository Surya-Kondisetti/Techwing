import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Awsccna1Component } from './awsccna1.component';

describe('Awsccna1Component', () => {
  let component: Awsccna1Component;
  let fixture: ComponentFixture<Awsccna1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Awsccna1Component]
    });
    fixture = TestBed.createComponent(Awsccna1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
