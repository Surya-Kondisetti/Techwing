import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndustrybannerComponent } from './industrybanner.component';

describe('IndustrybannerComponent', () => {
  let component: IndustrybannerComponent;
  let fixture: ComponentFixture<IndustrybannerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [IndustrybannerComponent]
    });
    fixture = TestBed.createComponent(IndustrybannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
