import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AwsredhatComponent } from './awsredhat.component';

describe('AwsredhatComponent', () => {
  let component: AwsredhatComponent;
  let fixture: ComponentFixture<AwsredhatComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AwsredhatComponent]
    });
    fixture = TestBed.createComponent(AwsredhatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
