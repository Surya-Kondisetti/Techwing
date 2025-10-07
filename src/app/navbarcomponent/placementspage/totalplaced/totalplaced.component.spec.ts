import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TotalplacedComponent } from './totalplaced.component';

describe('TotalplacedComponent', () => {
  let component: TotalplacedComponent;
  let fixture: ComponentFixture<TotalplacedComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TotalplacedComponent]
    });
    fixture = TestBed.createComponent(TotalplacedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
