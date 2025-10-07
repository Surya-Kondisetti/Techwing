import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CirruclumComponent } from './cirruclum.component';

describe('CirruclumComponent', () => {
  let component: CirruclumComponent;
  let fixture: ComponentFixture<CirruclumComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CirruclumComponent]
    });
    fixture = TestBed.createComponent(CirruclumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
