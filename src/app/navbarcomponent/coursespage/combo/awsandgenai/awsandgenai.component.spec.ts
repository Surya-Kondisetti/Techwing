import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AwsandgenaiComponent } from './awsandgenai.component';

describe('AwsandgenaiComponent', () => {
  let component: AwsandgenaiComponent;
  let fixture: ComponentFixture<AwsandgenaiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AwsandgenaiComponent]
    });
    fixture = TestBed.createComponent(AwsandgenaiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
