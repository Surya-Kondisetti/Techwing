import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroselectionComponent } from './heroselection.component';

describe('HeroselectionComponent', () => {
  let component: HeroselectionComponent;
  let fixture: ComponentFixture<HeroselectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HeroselectionComponent]
    });
    fixture = TestBed.createComponent(HeroselectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
