import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkflowButtonManagerComponent } from './workflow-button-manager.component';

describe('WorkflowButtonManagerComponent', () => {
  let component: WorkflowButtonManagerComponent;
  let fixture: ComponentFixture<WorkflowButtonManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WorkflowButtonManagerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WorkflowButtonManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
