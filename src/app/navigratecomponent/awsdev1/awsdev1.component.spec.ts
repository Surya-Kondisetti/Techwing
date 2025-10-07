import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Awsdev1Component } from './awsdev1.component';

describe('Awsdev1Component', () => {
  let component: Awsdev1Component;
  let fixture: ComponentFixture<Awsdev1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Awsdev1Component]
    });
    fixture = TestBed.createComponent(Awsdev1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
