import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AwsccnaComponent } from './awsccna.component';

describe('AwsccnaComponent', () => {
  let component: AwsccnaComponent;
  let fixture: ComponentFixture<AwsccnaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AwsccnaComponent]
    });
    fixture = TestBed.createComponent(AwsccnaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
