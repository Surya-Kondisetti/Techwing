import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MadanduiuxComponent } from './madanduiux.component';

describe('MadanduiuxComponent', () => {
  let component: MadanduiuxComponent;
  let fixture: ComponentFixture<MadanduiuxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MadanduiuxComponent]
    });
    fixture = TestBed.createComponent(MadanduiuxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
