import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CertiverifyComponent } from './certiverify.component';

describe('CertiverifyComponent', () => {
  let component: CertiverifyComponent;
  let fixture: ComponentFixture<CertiverifyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CertiverifyComponent]
    });
    fixture = TestBed.createComponent(CertiverifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
