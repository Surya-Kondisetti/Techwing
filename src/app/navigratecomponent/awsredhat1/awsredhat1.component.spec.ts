import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Awsredhat1Component } from './awsredhat1.component';

describe('Awsredhat1Component', () => {
  let component: Awsredhat1Component;
  let fixture: ComponentFixture<Awsredhat1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Awsredhat1Component]
    });
    fixture = TestBed.createComponent(Awsredhat1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
