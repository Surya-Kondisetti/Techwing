import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AwsdevComponent } from './awsdev.component';

describe('AwsdevComponent', () => {
  let component: AwsdevComponent;
  let fixture: ComponentFixture<AwsdevComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AwsdevComponent]
    });
    fixture = TestBed.createComponent(AwsdevComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
