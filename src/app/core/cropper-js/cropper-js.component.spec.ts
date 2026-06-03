/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { CropperJsComponent } from './cropper-js.component';

describe('CropperJsComponent', () => {
  let component: CropperJsComponent;
  let fixture: ComponentFixture<CropperJsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CropperJsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CropperJsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
