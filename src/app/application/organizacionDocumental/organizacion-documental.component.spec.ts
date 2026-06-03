import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganizacionDocumentalComponent } from './organizacion-documental.component';

describe('OrganizacionDocumentalComponent', () => {
  let component: OrganizacionDocumentalComponent;
  let fixture: ComponentFixture<OrganizacionDocumentalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrganizacionDocumentalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrganizacionDocumentalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
