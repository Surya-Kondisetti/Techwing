import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AwsgenaiComponent } from './awsgenai.component';

describe('AwsgenaiComponent', () => {
  let component: AwsgenaiComponent;
  let fixture: ComponentFixture<AwsgenaiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AwsgenaiComponent]
    });
    fixture = TestBed.createComponent(AwsgenaiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
