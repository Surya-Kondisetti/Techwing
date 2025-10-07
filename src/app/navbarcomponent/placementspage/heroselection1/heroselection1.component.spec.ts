import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Heroselection1Component } from './heroselection1.component';

describe('Heroselection1Component', () => {
  let component: Heroselection1Component;
  let fixture: ComponentFixture<Heroselection1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Heroselection1Component]
    });
    fixture = TestBed.createComponent(Heroselection1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
