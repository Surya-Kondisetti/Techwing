import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Heroselection4Component } from './heroselection4.component';

describe('Heroselection4Component', () => {
  let component: Heroselection4Component;
  let fixture: ComponentFixture<Heroselection4Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Heroselection4Component]
    });
    fixture = TestBed.createComponent(Heroselection4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
