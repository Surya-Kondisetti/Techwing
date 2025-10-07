import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechoutfitComponent } from './techoutfit.component';

describe('TechoutfitComponent', () => {
  let component: TechoutfitComponent;
  let fixture: ComponentFixture<TechoutfitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TechoutfitComponent]
    });
    fixture = TestBed.createComponent(TechoutfitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
