import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministracionButtonManagerComponent } from './administracion-button-manager.component';

describe('AdministracionButtonManagerComponent', () => {
  let component: AdministracionButtonManagerComponent;
  let fixture: ComponentFixture<AdministracionButtonManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdministracionButtonManagerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdministracionButtonManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
