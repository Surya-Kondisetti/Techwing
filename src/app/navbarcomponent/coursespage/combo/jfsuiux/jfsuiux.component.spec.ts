import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JfsuiuxComponent } from './jfsuiux.component';

describe('JfsuiuxComponent', () => {
  let component: JfsuiuxComponent;
  let fixture: ComponentFixture<JfsuiuxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [JfsuiuxComponent]
    });
    fixture = TestBed.createComponent(JfsuiuxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
