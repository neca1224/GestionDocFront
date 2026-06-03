import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministracionTrdComponent } from './administracion-trd.component';

describe('AdministracionTrdComponent', () => {
  let component: AdministracionTrdComponent;
  let fixture: ComponentFixture<AdministracionTrdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdministracionTrdComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdministracionTrdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
