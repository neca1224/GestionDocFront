import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeDependenceComponent } from './tree-dependence.component';

describe('TreeDependenceComponent', () => {
  let component: TreeDependenceComponent;
  let fixture: ComponentFixture<TreeDependenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TreeDependenceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TreeDependenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
