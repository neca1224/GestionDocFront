import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeDependenceUsersComponent } from './tree-dependence-users.component';

describe('TreeDependenceUsersComponent', () => {
  let component: TreeDependenceUsersComponent;
  let fixture: ComponentFixture<TreeDependenceUsersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TreeDependenceUsersComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TreeDependenceUsersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
