import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AwsjavaComponent } from './awsjava.component';

describe('AwsjavaComponent', () => {
  let component: AwsjavaComponent;
  let fixture: ComponentFixture<AwsjavaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AwsjavaComponent]
    });
    fixture = TestBed.createComponent(AwsjavaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
