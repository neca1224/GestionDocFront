import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeTrdComponent } from './tree-trd.component';

describe('TreeTrdComponent', () => {
  let component: TreeTrdComponent;
  let fixture: ComponentFixture<TreeTrdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TreeTrdComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TreeTrdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
